'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  TierKey, RoomInstance, Deal,
  TIERS, ROOMS, DEAL_CONFIG,
  TODAY, addDays, diffDays, diffHours, formatINR
} from './data';

type Selections = Record<string, RoomInstance[]>;
type ClaimedUpgrades = Record<string, boolean>;
type BeyondStep = 'closed' | 'mobile' | 'otp' | 'success';

interface BookingState {
  tier: TierKey;
  selections: Selections;
  claimedUpgrades: ClaimedUpgrades;
  bookingDates: { checkin: Date; checkout: Date };
  inclPopup: { open: boolean; roomKey: string };
  beyondStep: BeyondStep;
  beyondMobile: string;
  resendTimer: number;
  priceBarOpen: boolean;
}

interface BookingContextValue extends BookingState {
  setTier: (t: TierKey) => void;
  applyScenario: (s: string) => void;
  setCheckin: (d: Date) => void;
  setCheckout: (d: Date) => void;
  selectRoom: (key: string) => void;
  changeRoomCount: (key: string, delta: number) => void;
  setMeal: (key: string, idx: number, meal: string) => void;
  setGuest: (key: string, idx: number, field: 'adults' | 'children', delta: number) => void;
  claimUpgrade: (key: string) => void;
  revertUpgrade: (key: string) => void;
  openInclPopup: (key: string) => void;
  closeInclPopup: () => void;
  openBeyondSheet: () => void;
  closeBeyondSheet: () => void;
  submitMobile: (mobile: string) => void;
  submitOtp: (code: string) => boolean;
  completeBeyondFlow: () => void;
  skipBeyond: () => void;
  togglePriceBar: () => void;
  getNights: () => number;
  getActiveDeal: () => Deal | null;
  isMealUpgradeActive: () => boolean;
  calculateLineItems: () => LineItem[];
  getPricing: () => PricingResult;
  setResendTimer: React.Dispatch<React.SetStateAction<number>>;
}

export interface LineItem {
  room: typeof ROOMS[0];
  inst: RoomInstance;
  idx: number;
  nights: number;
  mealDeltaPerNight: number;
  mealTotal: number;
  roomTotalBase: number;
  dealDiscount: number;
  roomTotalAfterDeal: number;
  subtotal: number;
}

export interface PricingResult {
  items: LineItem[];
  subtotal: number;
  totalDealDiscount: number;
  strikeTotal: number;
  taxes: number;
  total: number;
  discountAmount: number;
  nights: number;
  deal: Deal | null;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [tier, setTierState] = useState<TierKey>('guest');
  const [selections, setSelections] = useState<Selections>({
    classic: [{ meal: 'breakfast', adults: 2, children: 0 }],
    deluxe: [], twin: [], suite: [],
  });
  const [claimedUpgrades, setClaimedUpgrades] = useState<ClaimedUpgrades>({});
  const [bookingDates, setBookingDates] = useState({
    checkin: addDays(TODAY, 15),
    checkout: addDays(TODAY, 16),
  });
  const [inclPopup, setInclPopup] = useState({ open: false, roomKey: '' });
  const [beyondStep, setBeyondStep] = useState<BeyondStep>('closed');
  const [beyondMobile, setBeyondMobile] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [priceBarOpen, setPriceBarOpen] = useState(false);

  const getNights = useCallback(() => {
    const n = diffDays(bookingDates.checkin, bookingDates.checkout);
    return Math.max(1, n);
  }, [bookingDates]);

  const getActiveDeal = useCallback((): Deal | null => {
    const nights = diffDays(bookingDates.checkin, bookingDates.checkout);
    const checkinAt2pm = new Date(bookingDates.checkin);
    checkinAt2pm.setHours(14, 0, 0, 0);
    const todayAt10 = new Date(TODAY);
    todayAt10.setHours(10, 0, 0, 0);
    const hoursToCheckin = diffHours(todayAt10, checkinAt2pm);
    const daysToCheckin = diffDays(TODAY, bookingDates.checkin);

    if (hoursToCheckin >= 0 && hoursToCheckin <= DEAL_CONFIG.lastMinute.hoursThreshold)
      return { ...DEAL_CONFIG.lastMinute, key: 'lastMinute' };
    if (daysToCheckin >= DEAL_CONFIG.earlyBird.daysThreshold)
      return { ...DEAL_CONFIG.earlyBird, key: 'earlyBird' };
    if (nights >= DEAL_CONFIG.longStay.nightsThreshold)
      return { ...DEAL_CONFIG.longStay, key: 'longStay' };
    return null;
  }, [bookingDates]);

  const isMealUpgradeActive = useCallback(() => {
    const tierUpgrade = tier === 'silver' || tier === 'gold' || tier === 'platinum';
    return tierUpgrade || getActiveDeal() !== null;
  }, [tier, getActiveDeal]);

  const calculateMealDelta = useCallback((meal: string) => {
    const t = TIERS[tier];
    if (meal === 'room-only-cp') return 0;
    if (meal === 'breakfast-map') return 400;
    if (meal === 'room-only') return 0;
    if (meal === 'breakfast') {
      if (tier === 'guest') return 200;
      if (t.beyondBreakfast) return 0;
      return 200;
    }
    if (meal === 'bf-lunch') return 650;
    return 0;
  }, [tier]);

  const calculateLineItems = useCallback((): LineItem[] => {
    const items: LineItem[] = [];
    const nights = Math.max(1, diffDays(bookingDates.checkin, bookingDates.checkout));
    const deal = getActiveDeal();
    ROOMS.forEach(room => {
      (selections[room.key] || []).forEach((inst, idx) => {
        const mealDeltaPerNight = calculateMealDelta(inst.meal);
        const roomTotalBase = room.basePrice * nights;
        const dealDiscount = deal ? Math.round(roomTotalBase * deal.pct) : 0;
        const roomTotalAfterDeal = roomTotalBase - dealDiscount;
        const mealTotal = mealDeltaPerNight * nights;
        const subtotal = roomTotalAfterDeal + mealTotal;
        items.push({ room, inst, idx, nights, mealDeltaPerNight, mealTotal, roomTotalBase, dealDiscount, roomTotalAfterDeal, subtotal });
      });
    });
    return items;
  }, [selections, bookingDates, getActiveDeal, calculateMealDelta]);

  const getPricing = useCallback((): PricingResult => {
    const items = calculateLineItems();
    const nights = Math.max(1, diffDays(bookingDates.checkin, bookingDates.checkout));
    const deal = getActiveDeal();
    const t = TIERS[tier];
    const subtotal = items.reduce((s, it) => s + it.subtotal, 0);
    const totalDealDiscount = items.reduce((s, it) => s + it.dealDiscount, 0);
    const strikeTotal = items.reduce((s, it) => s + it.room.strikePrice * nights, 0);
    const taxes = Math.round(subtotal * 0.18);
    let discountAmount = 0;
    let total = 0;
    if (tier === 'guest') {
      discountAmount = Math.round(subtotal * 0.07);
      total = subtotal + taxes - discountAmount;
    } else {
      discountAmount = Math.round(subtotal * t.discount);
      const capScaled = t.discountCap ? t.discountCap * nights : null;
      if (capScaled && discountAmount > capScaled) discountAmount = capScaled;
      total = subtotal + taxes - discountAmount;
    }
    return { items, subtotal, totalDealDiscount, strikeTotal, taxes, total, discountAmount, nights, deal };
  }, [calculateLineItems, bookingDates, getActiveDeal, tier]);

  const setTier = (t: TierKey) => {
    setTierState(t);
    setClaimedUpgrades({});
    setBeyondStep('closed');
    setBeyondMobile('');
  };

  const applyScenario = (s: string) => {
    if (s === 'default') setBookingDates({ checkin: addDays(TODAY, 15), checkout: addDays(TODAY, 16) });
    else if (s === 'longstay') setBookingDates({ checkin: addDays(TODAY, 4), checkout: addDays(TODAY, 9) });
    else if (s === 'earlybird') setBookingDates({ checkin: addDays(TODAY, 45), checkout: addDays(TODAY, 46) });
    else if (s === 'lastminute') setBookingDates({ checkin: new Date(TODAY), checkout: addDays(TODAY, 1) });
  };

  const setCheckin = (d: Date) => {
    setBookingDates(prev => {
      const checkout = diffDays(d, prev.checkout) < 1 ? addDays(d, 1) : prev.checkout;
      return { checkin: d, checkout };
    });
  };

  const setCheckout = (d: Date) => {
    setBookingDates(prev => {
      if (diffDays(prev.checkin, d) < 1) return prev;
      return { ...prev, checkout: d };
    });
  };

  const normalizeMeal = (meal: string, upgradeActive: boolean): string => {
    if (upgradeActive) {
      if (meal === 'room-only') return 'room-only-cp';
      if (meal === 'breakfast') return 'breakfast-map';
      if (meal === 'bf-lunch') return 'breakfast-map';
      return meal;
    } else {
      if (meal === 'room-only-cp') return 'room-only';
      if (meal === 'breakfast-map') return 'breakfast';
      return meal;
    }
  };

  const selectRoom = (key: string) => {
    setSelections(prev => {
      if ((prev[key] || []).length > 0) return prev;
      const room = ROOMS.find(r => r.key === key)!;
      return { ...prev, [key]: [{ meal: 'breakfast', adults: Math.min(2, room.maxAdults), children: 0 }] };
    });
  };

  const changeRoomCount = (key: string, delta: number) => {
    const room = ROOMS.find(r => r.key === key)!;
    setSelections(prev => {
      const cur = [...(prev[key] || [])];
      const target = cur.length + delta;
      if (target > room.stock || target < 0) return prev;
      if (delta > 0) cur.push({ meal: 'breakfast', adults: Math.min(2, room.maxAdults), children: 0 });
      else cur.pop();
      return { ...prev, [key]: cur };
    });
  };

  const setMeal = (key: string, idx: number, meal: string) => {
    setSelections(prev => {
      const arr = [...(prev[key] || [])];
      arr[idx] = { ...arr[idx], meal };
      return { ...prev, [key]: arr };
    });
  };

  const setGuest = (key: string, idx: number, field: 'adults' | 'children', delta: number) => {
    const room = ROOMS.find(r => r.key === key)!;
    setSelections(prev => {
      const arr = [...(prev[key] || [])];
      const inst = { ...arr[idx] };
      const min = field === 'adults' ? 1 : 0;
      const max = field === 'adults' ? room.maxAdults : room.maxChildren;
      const newVal = inst[field] + delta;
      if (newVal < min || newVal > max) return prev;
      inst[field] = newVal;
      arr[idx] = inst;
      return { ...prev, [key]: arr };
    });
  };

  const claimUpgrade = (key: string) => {
    setSelections(prev => {
      const arr = prev[key] || [];
      const newClaimed: ClaimedUpgrades = { ...claimedUpgrades };
      arr.forEach((_, i) => { newClaimed[`${key}-${i}`] = true; });
      setClaimedUpgrades(newClaimed);
      return prev;
    });
  };

  const revertUpgrade = (key: string) => {
    setClaimedUpgrades(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(k => { if (k.startsWith(`${key}-`)) delete next[k]; });
      return next;
    });
  };

  const openInclPopup = (key: string) => setInclPopup({ open: true, roomKey: key });
  const closeInclPopup = () => setInclPopup({ open: false, roomKey: '' });
  const openBeyondSheet = () => setBeyondStep('mobile');
  const closeBeyondSheet = () => { setBeyondStep('closed'); setBeyondMobile(''); setResendTimer(0); };

  const submitMobile = (mobile: string) => {
    setBeyondMobile(mobile);
    setBeyondStep('otp');
    setResendTimer(30);
  };

  const submitOtp = (code: string): boolean => {
    if (code === '123456') {
      setBeyondStep('success');
      return true;
    }
    return false;
  };

  const completeBeyondFlow = () => {
    setBeyondStep('closed');
    setBeyondMobile('');
    setTierState('bronze');
  };

  const skipBeyond = () => { closeBeyondSheet(); };
  const togglePriceBar = () => setPriceBarOpen(p => !p);

  const value: BookingContextValue = {
    tier, selections, claimedUpgrades, bookingDates,
    inclPopup, beyondStep, beyondMobile, resendTimer, priceBarOpen,
    setTier, applyScenario, setCheckin, setCheckout,
    selectRoom, changeRoomCount, setMeal, setGuest,
    claimUpgrade, revertUpgrade,
    openInclPopup, closeInclPopup,
    openBeyondSheet, closeBeyondSheet,
    submitMobile, submitOtp, completeBeyondFlow, skipBeyond,
    togglePriceBar,
    getNights, getActiveDeal, isMealUpgradeActive,
    calculateLineItems, getPricing,
    setResendTimer,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
