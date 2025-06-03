import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoutes = ({ children }) => {
    const { user } = use(AuthContext);
    const location = useLocation();

    //     if(loading){
    //     return <span className="loading loading-infinity loading-xl"></span>
    // }
    if (!user) {
        return <Navigate state={location?.pathname} to={'/sign-in'}></Navigate>
    }
    return children;
};

export default PrivateRoutes;