import React from "react";
import "./assets/scss/themes.scss";
import Route from "./Routes";
import ErrorBoundary from "../src/pages/Errors/ErrorBoundary";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // required for Toast styling

const route = <Route />;
function App() {
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        stacked
      />

      <ErrorBoundary fallback={route}>
        <React.Fragment>
          <Route />
        </React.Fragment>
      </ErrorBoundary>
    </>
  );
}

export default App;
