import React, { useContext } from "react";
import { InastalledAppContext } from "../../context/InastalledAppProvider";
import { toast } from "react-toastify";

const InstallationPage = () => {
  const { inastalledApp, setInastalledApp } = useContext(InastalledAppContext);

  const handelUninstall = (app) => {
    const resApps = inastalledApp.filter((apps) => apps.id != app.id);
    setInastalledApp(resApps);
    toast.warning(`${app.title} App is Uninstalled`);
  };

  return (
    <div className="container mx-auto my-10">
      {inastalledApp.length === 0 ? (
        <h2 className="font-bold text-4xl text-center my-5">
          No installed apps found!
        </h2>
      ) : (
        inastalledApp.map((app, ind) => {
          return (
            <div
              key={ind}
              className="flex gap-4 items-center justify-between shadow p-4 rounded-md bg-slate-100 mb-4"
            >
              <div>
                <img src={app.image} className="h-[120px] w-auto" alt="" />
                <h2 className="font-semibold text-2xl">{app.title}</h2>
              </div>
              <button
                className="btn bg-secondary text-white"
                onClick={() => handelUninstall(app)}
              >
                Uninstall
              </button>
            </div>
          );
        })
      )}
    </div>
  );
};

export default InstallationPage;
