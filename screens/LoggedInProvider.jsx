import { useState } from "react";
import PropTypes from "prop-types";
import LoggedInContext from "../context/LoggedInContext";

const LoggedInProvider=({children})=>{
    let [loggedIn,setLoggedIn]=useState(false);
    let [affectedEmailAddress,setAffectedEmailAddress]=useState(false);
    let [loggedInUser,setLoggedInUser]=useState("");
    let [loggedInUserWebsite,setLoggedInUserWebsite]=useState("");
    let [loggedInUserPhone,setLoggedInUserPhone]=useState("");
    let [authenticated,setIsAuthenticated]=useState(false);
     
     return(
        <LoggedInContext.Provider value={{
      loggedIn,setLoggedIn,
      affectedEmailAddress,setAffectedEmailAddress,
      loggedInUser,setLoggedInUser,
      authenticated,setIsAuthenticated,
      loggedInUserWebsite,setLoggedInUserWebsite,
      loggedInUserPhone,setLoggedInUserPhone

        }}>{children}</LoggedInContext.Provider>
     )
}

export default LoggedInProvider;
LoggedInProvider.propTypes={
    children:PropTypes.node.isRequired
}