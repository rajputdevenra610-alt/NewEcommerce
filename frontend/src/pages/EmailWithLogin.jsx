import { useContext, useState } from "react";
import { toast } from "react-toastify";
import SummaryApi from "../comman";
import { useNavigate } from "react-router-dom";
import Context from "../context";


function EmailWithLogin() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const { fetchUserDetails } = useContext(Context);
  const navigate=useNavigate()
const [timeLeft, setTimeLeft] = useState(0);

 const sendOtp = async () => {
  setStep(2); 

  try {
    const res = await fetch(SummaryApi.sendOtp.url, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message);
      setStep(1); 
      return;
    }

    toast.success("OTP Sent Successfully ✅");

  } catch (error) {
    toast.error("Network error ❌");
    setStep(1);
  }
};

  const verifyOtp = async () => {
    const res = await fetch(SummaryApi.verifyOtp.url, {
      method: "POST",
       credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, otp }),
    });

    const data = await res.json();
  console.log("verifyOtp ",data)
    if (!res.ok) {
      toast.error(data.message);
      return;
    }
     
    await fetchUserDetails()
    toast.success("Login Successful 🎉");
    
    navigate("/")
    console.log("after login otp data", data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
      
      <div className="bg-white rounded-2xl shadow-xl p-8 w-[350px] transition-all duration-300">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          {step === 1 ? "Login / Signup" : "Verify OTP"}
        </h2>

        {step === 1 && (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <button
              onClick={sendOtp}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-green-400"
            />

            <button
              onClick={verifyOtp}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Verify OTP
            </button>
          </>
        )}

        <p className="text-center text-sm text-gray-500 mt-4">
          {step === 1
            ? "We will send OTP to your email"
            : "Enter the OTP sent to your email"}
        </p>

      </div>
    </div>
  );
}

export default EmailWithLogin;