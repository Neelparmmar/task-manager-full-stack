import React from "react";
import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <p>Sorry, an unexpected error has occurred.</p>
      <h2>
        <i>{error.statusText}</i>
      </h2>
    </div>
  );
};

export default ErrorPage;
