import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthDataContext } from './AuthContext';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
    const [userData, setUserData] = useState(null);
    const { serverUrl } = useContext(AuthDataContext);

    const getCurrentUser = async () => {
        try {
            const response = await axios.get(`${serverUrl}/api/user/currentuser`, {
                withCredentials: true
            });
            setUserData(response.data.user ?? response.data);
        } catch (error) {
            setUserData(null);
            console.error('Error fetching current user:', error);
        }
    };

    useEffect(() => {
        getCurrentUser();
    }, [serverUrl]);

    return (
        <UserContext.Provider value={{ userData, setUserData, getCurrentUser }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;
