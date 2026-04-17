// import { useEffect, useState } from "react";
import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar";
import Home from "./page/home";
import { IdCardIcon } from "lucide-react";
import { BrowserRouter, Routes, Route, Link, data } from "react-router-dom";
import Analytics from "./page/analytics";
import Campaigns from "./page/campaigns";
import Billing from "./page/billing";
import Help from "./page/help";
import Login from "./page/login";
import { useNavigate } from "react-router-dom";
function App() {
  // const navigate = useNavigate();
  const [count, setCount] = useState<number>(0);
  const [tokenUser, setTokenUser] = useState<string | null>(null);
  // const [text, setText] = useState<string>("New User");
  const [dataUser, setDataUser] = useState<any>(null);
  const [allUserData, setAllUserData] = useState<any>(null);
  useEffect(() => {
    if (count > 0) {
      alert(`You clicked ${count} times!`);
    }
  }, [count]);
  useEffect(() => {
    setTokenUser(localStorage.getItem("token"));
    console.log(localStorage.getItem("token"));
    // navigate("/login");
  }, []);
  useEffect(() => {}, []);
  const [notifStatus, setNotifStatus] = useState<boolean>(true);
  console.log("notif", notifStatus);

  const postData = async () => {
    await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: dataUser?.username,
        password: dataUser?.password,
        expiresInMins: 30, // optional, defaults to 60
      }),
    })
      .then((res) => res.json())
      .then((res) => {
        if (res.accessToken) {
          localStorage.setItem("token", res.accessToken);
          localStorage.setItem("userData", JSON.stringify(res));

          setTokenUser(res.accessToken);
          window.location.href = "/";
        }
      });
  };

  return (
    <BrowserRouter>
      <>
        <Navbar
          userName="John Doe"
          userRole="Regional Manager"
          notifStatus={notifStatus}
          changeNotifStatus={() => setNotifStatus(!notifStatus)}
        />
        {tokenUser === null ? (
          <div className="container mx-auto p-4 flex flex-col items-center place-content-center h-[100vh]">
            <div className="flex flex-col gap-y-4 text-center">
              <h1>Welcome to Recipe Bank</h1>
              <h4>You need to login to access all the page</h4>
              <input
                type="text"
                placeholder="Username"
                className="border p-2 rounded-md mb-2"
                onChange={(e: any) =>
                  setDataUser({
                    ...dataUser,
                    username: e.target.value,
                  })
                }
              />
              <input
                type="password"
                placeholder="Password"
                className="border p-2 rounded-md mb-2"
                onChange={(e: any) =>
                  setDataUser({
                    ...dataUser,
                    password: e.target.value,
                  })
                }
              />
              <button
                className="disabled:bg-gray-500 disabled:cursor-not-allowed hover:bg-blue-400 cursor-pointer bg-blue-600 text-white px-4 py-2 rounded-md"
                onClick={() => {
                  postData();
                }}
                disabled={!dataUser?.username || !dataUser?.password}
              >
                Login
              </button>
            </div>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/campaigns" element={<Campaigns />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        )}
      </>
    </BrowserRouter>
  );
}

export default App;
