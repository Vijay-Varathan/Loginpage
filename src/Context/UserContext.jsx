import { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('myUsers');
        return savedUsers ? JSON.parse(savedUsers).users : [];
    });

    useEffect(() => {
        localStorage.setItem('myUsers', JSON.stringify({ users }));
    }, [users]);

    const addUser = (newUser) => {
        setUsers((prevUsers) => [...prevUsers, newUser]);
    };

    const validateUser = (email, password) => {
        return users.find((user) => user.email === email && user.password === password);
    };

    const userExists = (email) => {
        return users.some((user) => user.email === email);
    };

    return (
        <UserContext.Provider value={{ users, addUser, validateUser, userExists }}>
            {children}
        </UserContext.Provider>
    );
};
