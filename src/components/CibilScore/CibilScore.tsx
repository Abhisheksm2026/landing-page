import "./CibilScore.css";
import heroImg from "../../assets/images/hero-man.png";
import { useState, useRef, useEffect } from "react";
import toast from "react-hot-toast";

/* ================= TYPES ================= */

type VerificationState = "idle" | "loading" | "success";

export default function CibilScore(): JSX.Element {
  const [mobile, setMobile] = useState<string>("");
  const [accepted, setAccepted] = useState<boolean>(false);
  const [whatsappConsent, setWhatsappConsent] = useState<boolean>(false);
  const [showOtp, setShowOtp] = useState<boolean>(false);
  const [showWaitlist, setShowWaitlist] = useState<boolean>(false);

  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [verificationState, setVerificationState] =
    useState<VerificationState>("idle");

  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  /* ================= SCROLL TO TOP ================= */

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* ================= AUTO FOCUS OTP ================= */

  useEffect(() => {
    if (showOtp) {
      inputsRef.current[0]?.focus();
    }
  }, [showOtp]);

  /* ================= MOBILE SUBMIT ================= */

  const handleSubmit = (): void => {
    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(mobile)) {
      toast.error("Please enter a valid 10-digit Indian mobile number");
      return;
    }

    if (!accepted) {
      toast.error("You must accept Terms & Conditions to proceed");
      return;
    }

    toast.success("OTP sent successfully!");
    setShowOtp(true);
  };

  /* ================= OTP CHANGE ================= */

  const handleOtpChange = (value: string, index: number): void => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  /* ================= OTP BACKSPACE ================= */

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ): void => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  /* ================= OTP PASTE ================= */

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLDivElement>): void => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");

    if (pasted.length === 6) {
      const newOtp = pasted.split("");
      setOtp(newOtp);
      inputsRef.current[5]?.focus();
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  /* ================= VERIFY OTP ================= */

  const handleVerifyOtp = (): void => {
    if (!isOtpComplete) return;

    setVerificationState("loading");

    setTimeout(() => {
      setVerificationState("success");
      toast.success("Verified Successfully ✅");

      setTimeout(() => {
        setShowWaitlist(true);
      }, 1000);
    }, 1800);
  };

  const handleResendOtp = (): void => {
    toast.success("OTP resent successfully!");
  };

  /* ================= EDIT MOBILE ================= */

  const handleEditMobile = (): void => {
    setShowOtp(false);
    setOtp(["", "", "", "", "", ""]);
  };

  return (
    <section className="cibil-hero">
      {verificationState === "loading" && (
        <div className="otp-overlay">
          <div className="otp-overlay-content">
            <div className="smart-spinner"></div>
            <p>Verifying OTP...</p>
          </div>
        </div>
      )}

      <div className="cibil-container">
        <div className="cibil-left">
          {showWaitlist ? (
            <div className="waitlist-card">
              <div className="waitlist-icon">✔</div>

              <h2>You are in the waitlist</h2>
              <p>We will connect with you soon.</p>

              <span className="waitlist-mobile">+91 {mobile}</span>
            </div>
          ) : (
            <>
              <h1>
                Score kam hai? <br />
                <span>Don't just wait, </span> <br />
                <span>Build one with your Bade BhaiSab.</span>
              </h1>

              <div className="cibil-trust">
                <span>✔ Powered by CIBIL</span>
                <span>✔ No Spam Calls</span>
              </div>

              {!showOtp ? (
                <>
                  <div className="cibil-form">
                    <input
                      type="text"
                      placeholder="+91 Enter mobile number"
                      value={mobile}
                      onChange={(e) =>
                        setMobile(e.target.value.replace(/\D/g, ""))
                      }
                      maxLength={10}
                      aria-label="Enter mobile number"
                    />

                    <button
                      className="primary-btn"
                      onClick={handleSubmit}
                      disabled={!mobile || mobile.length !== 10 || !accepted}
                    >
                      Get Score
                    </button>
                  </div>

                  <label className="cibil-terms">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={() => setAccepted(!accepted)}
                    />
                    <span>
                      By proceeding, you agree with our
                      <b> Terms & Conditions </b> & <b> Privacy Policy</b>
                    </span>
                  </label>

                  <label className="cibil-terms">
                    <input
                      type="checkbox"
                      checked={whatsappConsent}
                      onChange={() =>
                        setWhatsappConsent(!whatsappConsent)
                      }
                    />
                    <span>
                      I agree to receive updates on WhatsApp regarding my
                      CIBIL score and loan offers.
                    </span>
                  </label>
                </>
              ) : (
                <>
                  <div className="cibil-form otp-mode">
                    <div
                      className="otp-box-container"
                      onPaste={handleOtpPaste}
                    >
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          maxLength={1}
                          value={digit}
                          ref={(el) => {
                            inputsRef.current[index] = el;
                          }}
                          onChange={(e) =>
                            handleOtpChange(e.target.value, index)
                          }
                          onKeyDown={(e) => handleKeyDown(e, index)}
                          className="otp-box"
                        />
                      ))}
                    </div>

                    <span
                      className="resend-otp"
                      onClick={handleResendOtp}
                    >
                      Resend OTP
                    </span>

                    <button
                      className="primary-btn"
                      onClick={handleVerifyOtp}
                      disabled={!isOtpComplete}
                    >
                      Verify OTP
                    </button>
                  </div>

                  <div className="otp-info">
                    +91 {mobile}
                    <span
                      className="edit-number"
                      onClick={handleEditMobile}
                    >
                      Edit
                    </span>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <div className="cibil-right">
          <img src={heroImg} alt="Hero Illustration" />
        </div>
      </div>
    </section>
  );
}