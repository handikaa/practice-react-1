import reactLogo from "../../assets/react.svg";
import "../../App.css";
import { Bell, User, BellDot, LogOut } from "lucide-react";
import { useEffect, useState } from "react";
import { data, Link } from "react-router-dom";
const Navbar = (props: any) => {
  const { notifStatus, changeNotifStatus } = props;
  const [currentMenu, setCurrentMenu] = useState<string>("Dashboard");
  const [dataUser, setDataUser] = useState<any>(null);
  //   console.log("current", userData);
  useEffect(() => {
    getDataUserStorage();
  }, []);
  const getDataUserStorage = async () => {
    const userDataString = await localStorage.getItem("userData");
    if (userDataString) {
      const userData = JSON.parse(userDataString);
      setDataUser(userData);
    }
  };
  console.log("dataUser", dataUser);

  const logoutAction = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.location.href = "/";
  };

  return (
    <div className="flex flex-row border-b border-gray-700">
      <div className="basis-2/9 p-4">
        <img src={reactLogo} className="framework inline" alt="React logo" />{" "}
        <span className="text-white font-bold text-xl ml-2">React Test</span>
      </div>
      <div className="basis-6/9 py-5">
        <div className="flex flex-row gap-x-6 text-white">
          <Link
            to="/"
            className={`hover:opacity-70 cursor-pointer ${currentMenu === "Dashboard" ? "border-b border-white" : ""}`}
            onClick={() => setCurrentMenu("Dashboard")}
          >
            Dashboard
          </Link>
          <Link
            to="/analytics"
            className={`hover:opacity-70 cursor-pointer ${currentMenu === "Analytics" ? "border-b border-white" : ""}`}
            onClick={() => setCurrentMenu("Analytics")}
          >
            Analytics
          </Link>
          <Link
            to="/campaigns"
            className={`hover:opacity-70 cursor-pointer ${currentMenu === "Campaigns" ? "border-b border-white" : ""}`}
            onClick={() => setCurrentMenu("Campaigns")}
          >
            Campaigns
          </Link>
          <Link
            to="/billing"
            className={`hover:opacity-70 cursor-pointer ${currentMenu === "Billing" ? "border-b border-white" : ""}`}
            onClick={() => setCurrentMenu("Billing")}
          >
            Billing
          </Link>
          <Link
            to="/help"
            className={`hover:opacity-70 cursor-pointer ${currentMenu === "Help" ? "border-b border-white" : ""}`}
            onClick={() => setCurrentMenu("Help")}
          >
            Help
          </Link>
        </div>
      </div>
      {dataUser !== null ? (
        <div className="basis-2/9 place-items-end pr-4">
          <div className="flex flex-row pt-3 gap-x-2 ">
            <div
              className="bg-blue-900 px-2 py-2 rounded-md cursor-pointer text-white hover:bg-blue-700"
              onClick={changeNotifStatus}
            >
              {notifStatus ? <BellDot /> : <Bell />}
            </div>
            <div className="flex flex-row">
              <div className="bg-blue-900 px-2 py-2 rounded-md text-white">
                <User />
              </div>
            </div>
            <div className="flex flex-col">
              <div>{dataUser?.firstName}</div>
              <div className="text-xs">{dataUser?.email}</div>
            </div>
            <div
              className="bg-red-900 px-2 py-2 rounded-md cursor-pointer text-white hover:bg-red-700"
              onClick={logoutAction}
            >
              <LogOut />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
export default Navbar;
