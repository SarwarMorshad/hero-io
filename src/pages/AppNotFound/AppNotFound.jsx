import React from "react";
import { useNavigate } from "react-router";
import appErrorImage from "../../assets/App-Error.png";

const AppNotFound = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate("/apps");
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      {/* Error Image */}
      <div className="mb-8">
        <img src={appErrorImage} alt="App Not Found" className="w-64 h-64 md:w-80 md:h-80 object-contain" />
      </div>

      {/* Error Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">OPPS!! APP NOT FOUND</h2>

      {/* Error Message */}
      <p className="text-gray-600 text-center mb-8 max-w-md">
        The App you are requesting is not found on our system. please try another apps
      </p>

      {/* Go Back Button */}
      <button
        onClick={handleGoBack}
        className="px-8 py-3 rounded-lg font-semibold text-white transition-all"
        style={{
          background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
        }}
      >
        Go Back!
      </button>
    </div>
  );
};

export default AppNotFound;
