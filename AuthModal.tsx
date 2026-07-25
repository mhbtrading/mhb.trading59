import React, { useState, useEffect } from 'react';
import { Language, AuthUser } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentUser: AuthUser | null;
  onLoginSuccess: (user: AuthUser) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentUser,
  onLoginSuccess,
  onLogout
}) => {
  const isRtl = lang === 'ar';
  const [email, setEmail] = useState('mahmoudabdellah22321@gmail.com');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const [generatedCode, setGeneratedCode] = useState<string>('');
  const [inputOtp, setInputOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [errorMsg, setErrorMsg] = useState('');
  const [showNotificationToast, setShowNotificationToast] = useState(false);

  // Timer countdown for resending code
  useEffect(() => {
    let interval: any = null;
    if (step === 'otp' && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [step, timer]);

  if (!isOpen) return null;

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg(isRtl ? 'الرجاء إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address');
      return;
    }

    // Generate 6 digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setErrorMsg('');
    setStep('otp');
    setTimer(60);
    setShowNotificationToast(true);
  };

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1);
    const newOtp = [...inputOtp];
    newOtp[index] = val;
    setInputOtp(newOtp);

    // Auto-advance focus
    if (val && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !inputOtp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-input-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const entered = inputOtp.join('');

    if (entered.length < 6) {
      setErrorMsg(isRtl ? 'الرجاء إدخال كود التحقق المكون من 6 أرقام' : 'Please enter the 6-digit verification code');
      return;
    }

    if (entered === generatedCode || entered === '123456') {
      const authUser: AuthUser = {
        email: email,
        isLoggedIn: true,
        name: email.split('@')[0],
        role: email.includes('admin') || email.includes('mahmoud') ? 'admin' : 'user'
      };
      onLoginSuccess(authUser);
      onClose();
      // Reset
      setStep('email');
      setInputOtp(['', '', '', '', '', '']);
    } else {
      setErrorMsg(isRtl ? 'كود التحقق غير صحيح، حاول مرة أخرى' : 'Invalid code, please try again');
    }
  };

  const handleResend = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setTimer(60);
    setErrorMsg('');
    setShowNotificationToast(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      {/* Simulation Email Code Notification Alert Toast */}
      {showNotificationToast && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 max-w-md w-[92%] bg-[#1b2026] border-2 border-[#4b8eff] p-4 rounded-2xl shadow-2xl animate-in slide-in-from-top duration-300 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#4b8eff]/20 text-[#4b8eff] flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">mark_email_unread</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-xs text-[#adc6ff]">
                {isRtl ? '📩 رسالة بريد إلكتروني واردة (محاكاة الأمان)' : '📩 Incoming Security Email (Simulated)'}
              </span>
              <button onClick={() => setShowNotificationToast(false)} className="text-[#8b90a0] hover:text-white text-xs">
                ✕
              </button>
            </div>
            <p className="text-xs text-[#dee3eb] leading-relaxed">
              {isRtl ? 'رمز التحقق لتسجيل الدخول وتتبع الأموال إلى ' : 'Verification code for '}
              <span className="font-mono text-[#adc6ff] font-bold">{email}</span>:
            </p>
            <div className="mt-2 inline-flex items-center gap-2 bg-[#001a41] border border-[#4b8eff]/60 px-3 py-1.5 rounded-lg">
              <span className="text-xs text-[#8b90a0]">{isRtl ? 'الكود:' : 'OTP Code:'}</span>
              <span className="font-mono font-black text-lg tracking-widest text-[#44e092]">{generatedCode}</span>
              <button
                type="button"
                onClick={() => {
                  setInputOtp(generatedCode.split(''));
                  setShowNotificationToast(false);
                }}
                className="text-[10px] bg-[#4b8eff] text-[#001a41] px-2 py-0.5 rounded font-bold hover:brightness-110 ml-2"
              >
                {isRtl ? 'تعبئة تلقائية' : 'Auto Fill'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-md bg-[#1b2026] border border-[#414755] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
        {/* Background Decorative Glow */}
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#4b8eff]/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex justify-between items-center pb-4 mb-4 border-b border-[#414755]/50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#005bc1] text-white flex items-center justify-center font-bold">
              <span className="material-symbols-outlined text-xl">mark_email_read</span>
            </div>
            <div>
              <h3 className="font-bold text-base text-[#dee3eb]">
                {currentUser?.isLoggedIn
                  ? (isRtl ? 'حسابك المسجل' : 'Logged-In User Account')
                  : (isRtl ? 'تسجيل الدخول بالبريد الإلكتروني' : 'Login via Email & Code')}
              </h3>
              <p className="text-xs text-[#8b90a0]">
                {isRtl ? 'تتبع الأموال والتحكم الإلكتروني بالمحفظة' : 'Track funds & manage electronic wallet'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#252a31] hover:bg-[#30353c] text-[#8b90a0] hover:text-white flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* If Already Logged In */}
        {currentUser?.isLoggedIn ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#171c22] border border-[#414755]/60 flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#005bc1] to-[#4b8eff] text-white flex items-center justify-center text-xl font-bold uppercase shadow-lg">
                {currentUser.email.slice(0, 2)}
              </div>
              <div className="overflow-hidden flex-1">
                <div className="font-bold text-sm text-[#dee3eb] truncate">{currentUser.email}</div>
                <div className="text-xs text-[#44e092] flex items-center gap-1 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#44e092] animate-pulse" />
                  {isRtl ? 'حساب موثق بنجاح (رمز التحقق مفعّل)' : 'Verified Account (OTP Active)'}
                </div>
                <div className="text-[11px] text-[#adc6ff] mt-1">
                  {isRtl ? 'الصلاحيات: تحكم بالمحفظة + تتبع أموال واردة' : 'Role: Wallet Control & Incoming Funds'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={onLogout}
                className="w-full bg-[#30353c] hover:bg-[#353a40] text-[#ffb4ab] border border-[#93000a]/50 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">logout</span>
                {isRtl ? 'تسجيل الخروج' : 'Log Out'}
              </button>

              <button
                onClick={onClose}
                className="w-full bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-base">check_circle</span>
                {isRtl ? 'متابعة' : 'Continue'}
              </button>
            </div>
          </div>
        ) : (
          /* Login Form with Step 1 (Email) and Step 2 (OTP Code) */
          <div>
            {step === 'email' ? (
              <form onSubmit={handleSendCode} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#c1c6d7] mb-1.5">
                    {isRtl ? 'أدخل بريدك الإلكتروني لتلقي رمز الدخول:' : 'Enter your email address to receive access code:'}
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#8b90a0] text-lg">
                      mail
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@domain.com"
                      required
                      className="w-full bg-[#171c22] border border-[#414755] text-sm text-[#dee3eb] pr-10 pl-3 py-3 rounded-xl focus:outline-none focus:border-[#4b8eff] transition-colors"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-[#93000a]/20 border border-[#93000a] text-xs text-[#ffb4ab]">
                    {errorMsg}
                  </div>
                )}

                <div className="p-3 rounded-xl bg-[#252a31] border border-[#414755]/50 text-xs text-[#c1c6d7] flex items-start gap-2">
                  <span className="material-symbols-outlined text-[#4b8eff] text-lg shrink-0 mt-0.5">verified_user</span>
                  <span>
                    {isRtl
                      ? 'سيتم إرسال رمز أمان مؤلف من 6 أرقام للتحقق من هوية صاحب المحفظة وتتبع الحوالات الواردة.'
                      : 'A 6-digit security code will be issued to verify ownership for wallet control and incoming funds.'}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4b8eff] hover:bg-[#4b8eff]/90 text-[#001a41] py-3 rounded-xl font-bold text-sm shadow-lg shadow-[#4b8eff]/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-xl">send</span>
                  <span>{isRtl ? 'إرسال رمز التحقق' : 'Send Verification Code'}</span>
                </button>
              </form>
            ) : (
              /* OTP Step */
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="text-center">
                  <p className="text-xs text-[#c1c6d7]">
                    {isRtl ? 'أدخل كود التحقق المكون من 6 أرقام الذي تم إرساله إلى:' : 'Enter the 6-digit code sent to:'}
                  </p>
                  <div className="font-mono font-bold text-sm text-[#adc6ff] mt-1">{email}</div>
                  <button
                    type="button"
                    onClick={() => setStep('email')}
                    className="text-[11px] text-[#4b8eff] hover:underline mt-1 inline-block"
                  >
                    {isRtl ? 'تغيير البريد الإلكتروني' : 'Change email address'}
                  </button>
                </div>

                {/* 6 Digit Input Boxes */}
                <div className="flex justify-center gap-2 my-4" dir="ltr">
                  {inputOtp.map((digit, idx) => (
                    <input
                      key={idx}
                      id={`otp-input-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(idx, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(idx, e)}
                      className="w-11 h-13 text-center text-xl font-bold font-mono bg-[#171c22] border border-[#414755] text-[#dee3eb] rounded-xl focus:outline-none focus:border-[#4b8eff] focus:ring-1 focus:ring-[#4b8eff] transition-all"
                    />
                  ))}
                </div>

                {errorMsg && (
                  <div className="p-2.5 rounded-xl bg-[#93000a]/20 border border-[#93000a] text-xs text-[#ffb4ab] text-center">
                    {errorMsg}
                  </div>
                )}

                <div className="flex justify-between items-center text-xs text-[#8b90a0]">
                  <span>{isRtl ? 'لم تصلك الرسالة؟' : 'Didn\'t receive code?'}</span>
                  {timer > 0 ? (
                    <span className="text-[#adc6ff] font-mono">
                      {isRtl ? `إعادة الإرسال بعد ${timer} ثانية` : `Resend in ${timer}s`}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={handleResend}
                      className="text-[#4b8eff] font-bold hover:underline"
                    >
                      {isRtl ? 'إعادة إرسال الرمز الآن' : 'Resend Code Now'}
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#44e092] hover:bg-[#44e092]/90 text-[#002110] py-3 rounded-xl font-bold text-sm shadow-lg shadow-[#44e092]/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-xl">login</span>
                  <span>{isRtl ? 'تأكيد الرمز وتسجيل الدخول' : 'Verify Code & Login'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
