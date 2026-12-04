import { useEffect, useState } from 'react';
import { CheckCircle2, Calendar, Clock } from 'lucide-react';
import {
  BRANCH_LOCATIONS,
  TIME_SLOTS,
  TREATMENTS,
} from '../data/clinicData';

interface BookingFormProps {
  preselectedService?: string;
  preselectedBranch?: string;
  compact?: boolean;
  onSuccessDone?: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  date?: string;
}

export function BookingForm({
  preselectedService,
  preselectedBranch,
  compact = false,
  onSuccessDone,
}: BookingFormProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const [branch, setBranch] = useState(
    preselectedBranch || BRANCH_LOCATIONS[0].name
  );
  const [service, setService] = useState(
    preselectedService || TREATMENTS[6].title
  );
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setConfirmedRef(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedBranch) {
      setBranch(preselectedBranch);
      setConfirmedRef(null);
    }
  }, [preselectedBranch]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid Nigerian phone number.';
    }
    if (!date) {
      nextErrors.date = 'Please select an appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const code = `ORC-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  const handleReset = () => {
    setConfirmedRef(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrors({});
  };

  const selectedBranchDetails =
    BRANCH_LOCATIONS.find((b) => b.name === branch) ?? BRANCH_LOCATIONS[0];

  if (confirmedRef) {
    return (
      <div className="p-5 sm:p-8 rounded-xl border border-[#dfc0cf] bg-[#faf2f6]">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="w-6 h-6 text-[#7a1c4b] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-mono font-medium text-[#7a1c4b]">
              Booking Request Confirmed · Ref {confirmedRef}
            </p>
            <h3 className="text-xl font-semibold text-[#1f0f18] mt-1">
              We look forward to seeing you, {fullName}
            </h3>
            <p className="text-sm text-[#5c4c54] mt-2 leading-relaxed">
              A confirmation copy and new-patient intake link have been prepared for{' '}
              <span className="font-medium text-[#1f0f18] break-all">{email}</span>. Our front desk
              will confirm your HMO or payment details before your arrival.
            </p>
          </div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 gap-4 p-4 rounded-lg bg-white border border-[#e3d4dc] text-sm">
          <div>
            <p className="text-xs text-[#6e5d66]">Treatment</p>
            <p className="font-medium text-[#1f0f18] mt-0.5">{service}</p>
          </div>
          <div>
            <p className="text-xs text-[#6e5d66]">Studio Location</p>
            <p className="font-medium text-[#1f0f18] mt-0.5">{selectedBranchDetails.name}</p>
            <p className="text-xs text-[#6e5d66]">{selectedBranchDetails.address}</p>
          </div>
          <div>
            <p className="text-xs text-[#6e5d66]">Date &amp; Time</p>
            <p className="font-mono font-medium text-[#1f0f18] mt-0.5 tabular-nums">
              {date} · {timeSlot}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6e5d66]">Studio Direct Line</p>
            <p className="font-mono font-medium text-[#1f0f18] mt-0.5 tabular-nums">
              {selectedBranchDetails.phone}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#2a1721] bg-white border border-[#d6c4cd] hover:bg-[#faf5f7] rounded-lg transition-colors cursor-pointer"
          >
            Book Another Appointment
          </button>
          {onSuccessDone && (
            <button
              type="button"
              onClick={onSuccessDone}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#7a1c4b] hover:bg-[#5e1439] rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label className="block text-xs font-medium text-[#3b2631] mb-2">
          Select Lagos Studio
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BRANCH_LOCATIONS.map((loc) => {
            const active = branch === loc.name;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setBranch(loc.name)}
                className={`min-h-[56px] text-left px-4 py-3 rounded-lg border transition-colors duration-150 cursor-pointer active:scale-[0.99] ${
                  active
                    ? 'border-[#7a1c4b] bg-[#faf2f6] text-[#1f0f18]'
                    : 'border-[#e3d4dc] bg-[#fcf8fa] text-[#3b2631] hover:border-[#cbb5c0] hover:bg-white'
                }`}
              >
                <p className="text-sm font-semibold">{loc.name}</p>
                <p className="text-xs text-[#6e5d66] mt-0.5">{loc.address}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={compact ? 'modal-service' : 'inline-service'}
            className="block text-xs font-medium text-[#3b2631] mb-1.5"
          >
            Treatment or Consultation
          </label>
          <select
            id={compact ? 'modal-service' : 'inline-service'}
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full h-12 sm:h-11 px-3 text-base sm:text-sm text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
          >
            {TREATMENTS.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} ({item.startingPrice})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-date' : 'inline-date'}
            className="block text-xs font-medium text-[#3b2631] mb-1.5"
          >
            Preferred Date
          </label>
          <div className="relative">
            <Calendar
              className="w-4 h-4 text-[#8c7a83] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={compact ? 'modal-date' : 'inline-date'}
              type="date"
              min={todayIso}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full h-12 sm:h-11 pl-9 pr-3 text-base sm:text-sm font-mono tabular-nums text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
            />
          </div>
          {errors.date && (
            <p className="text-xs text-rose-700 mt-1">{errors.date}</p>
          )}
        </div>
      </div>

      <div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-[#3b2631] mb-2">
          <Clock className="w-3.5 h-3.5 text-[#8c7a83]" aria-hidden="true" />
          Available Time Windows
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = timeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setTimeSlot(slot)}
                className={`min-h-[44px] py-2.5 px-2 text-xs font-mono tabular-nums rounded-lg border transition-colors cursor-pointer whitespace-nowrap active:scale-[0.98] ${
                  active
                    ? 'bg-[#24121c] text-white border-[#24121c]'
                    : 'bg-[#fcf8fa] text-[#3b2631] border-[#e3d4dc] hover:border-[#bba4b0] hover:bg-white'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor={compact ? 'modal-name' : 'inline-name'}
            className="block text-xs font-medium text-[#3b2631] mb-1.5"
          >
            Patient Full Name
          </label>
          <input
            id={compact ? 'modal-name' : 'inline-name'}
            type="text"
            autoComplete="name"
            placeholder="Chinedu Okafor"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full h-12 sm:h-11 px-3 text-base sm:text-sm text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
          />
          {errors.fullName && (
            <p className="text-xs text-rose-700 mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-phone' : 'inline-phone'}
            className="block text-xs font-medium text-[#3b2631] mb-1.5"
          >
            Mobile Phone
          </label>
          <input
            id={compact ? 'modal-phone' : 'inline-phone'}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+234 803 555 0184"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-12 sm:h-11 px-3 text-base sm:text-sm font-mono tabular-nums text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
          />
          {errors.phone && (
            <p className="text-xs text-rose-700 mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-email' : 'inline-email'}
            className="block text-xs font-medium text-[#3b2631] mb-1.5"
          >
            Email Address
          </label>
          <input
            id={compact ? 'modal-email' : 'inline-email'}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="chinedu@example.ng"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 sm:h-11 px-3 text-base sm:text-sm text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
          />
          {errors.email && (
            <p className="text-xs text-rose-700 mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'modal-notes' : 'inline-notes'}
          className="block text-xs font-medium text-[#3b2631] mb-1.5"
        >
          Comfort Preferences or HMO Provider (Optional)
        </label>
        <input
          id={compact ? 'modal-notes' : 'inline-notes'}
          type="text"
          placeholder="e.g., Sensitive gums, Hygeia HMO / AXA Mansard, or preferred doctor"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-12 sm:h-11 px-3 text-base sm:text-sm text-[#1f0f18] bg-white border border-[#d6c4cd] rounded-lg focus:border-[#7a1c4b] focus:outline-none"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-[#6e5d66]">
          No deposit required to reserve a consultation slot.
        </p>
        <button
          type="submit"
          className="w-full sm:w-auto min-h-[48px] sm:min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#7a1c4b] hover:bg-[#5e1439] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
        >
          Confirm Appointment Request
        </button>
      </div>
    </form>
  );
}
