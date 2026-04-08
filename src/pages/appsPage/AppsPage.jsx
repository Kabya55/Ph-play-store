import React from "react";
import { HashLoader } from "react-spinners";
import useApps from "../../hook/useApps";
import AppCard from "../../component/ui/AppCard";

const AppsPage = () => {
  const { apps, loading } = useApps();

  return (
    <div className="container mx-auto my-10">
      {/* Section header */}
      <div className="mb-12 text-center max-w-[50%] mx-auto">
        <h2 className="font-bold text-4xl">All apps</h2>
        <p className="text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Possimus
          reiciendis eos laborum tempore quis hic quod cupiditate, consequuntur
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center">
          <HashLoader color="#ad46ff" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {apps.map((app, ind) => {
            return <AppCard app={app} key={ind} />;
          })}
        </div>
      )}
    </div>
  );
};

export default AppsPage;
