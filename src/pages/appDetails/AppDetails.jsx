import { HashLoader } from "react-spinners";
import useApps from "../../hook/useApps";
import { useParams } from "react-router";
import { useContext } from "react";
import { InastalledAppContext } from "../../context/InastalledAppProvider";
import { toast } from "react-toastify";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const expectedApp = apps.find((app) => String(app.id) === id);

  const { inastalledApp, setInastalledApp } = useContext(InastalledAppContext);

  if (loading) {
    return (
      <div className="h-[60vh] flex justify-center items-center">
        <HashLoader color="#ad46ff" />
      </div>
    );
  }

  const isInstalled = inastalledApp.find((app) => app.id === expectedApp?.id);

  const handelInastaledApp = () => {
    if (isInstalled) {
      toast.warning("Already installed!");
      return;
    }

    setInastalledApp([...inastalledApp, expectedApp]);
    toast.success(`${expectedApp.title} App is installed`);
  };

  return (
    <div className="container mx-auto ">
      <div className="shadow p-6 space-y-2 text-center">
        <img
          src={expectedApp.image}
          alt=""
          className="mx-auto h-[250px] w-auto"
        />
        <h2 className="font-semibold text-3xl">{expectedApp.title}</h2>
        <p>
          Developed by:{" "}
          <span className="font-semibold text-3xl text-purple-500">
            {expectedApp.companyName}
          </span>{" "}
        </p>

        <button
          className={`btn text-white ${
            isInstalled ? "bg-gray-400 cursor-not-allowed" : "bg-purple-500"
          }`}
          onClick={handelInastaledApp}
        >
          {isInstalled ? "Installed" : "Install now"}
        </button>
      </div>
    </div>
  );
};

export default AppDetails;
