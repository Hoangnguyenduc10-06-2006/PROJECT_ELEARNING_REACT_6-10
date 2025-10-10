import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRouter(props: any) {
  let statusLogin = true;
  if ((statusLogin === false)) {
    return <Navigate to={"/"}></Navigate>;
  } else {
    return props.element;
  }
}
