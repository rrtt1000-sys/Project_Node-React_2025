import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { Button } from 'primereact/button';
import { TabMenu } from 'primereact/tabmenu';

export default function Header() {
    const [username, setUsername] = useState("Guest");
    const navigate = useNavigate();
    const location = useLocation();
    const [activeIndex, setActiveIndex] = useState(3);

    useEffect(() => {
        const index = items.findIndex(item => item.path === location.pathname);
        setActiveIndex(index !== -1 ? index : 0);
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUsername(decoded.username);
            } catch (e) {
                console.error("Invalid token", e);
            }
        }
    }, [location.pathname]);

    const items = [
        {
            label: 'Home',
            icon: 'pi pi-home',
            path: '/'
        },
        {
            label: 'Apartments',
            icon: 'pi pi-sun',
            path: '/all'
        },
        {
            label: 'Add',
            icon: 'pi pi-plus-circle',
            path: '/addapartment'
        }
    ];

    const start = <img src="./f2.png" alt="logo" height={80} style={{ marginRight: '1rem' }} />;
    const end = (
        <div className="flex align-items-center gap-3">
            <Button onClick={() => navigate('/login')} className="p-button-sm p-button-text pi pi-user" style={{ width: "20px", textAlign: 'center' }} />
            <span>Hello {username}</span>
           {username !== "Guest" ?<Button icon="pi pi-heart" style={{ borderRadius: '50%' }} onClick={() => {
                navigate('/favorites');
            }} />:null}
            <Button icon="pi pi-sign-out" severity="success" onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("favorites");
                navigate('/');
                window.location.reload()
            }} />
        </div>
    );

    return (
        <div className="flex justify-content-between align-items-center p-3 shadow-2" style={{ backgroundColor: 'white', position: 'sticky', top: 0, right: 0, zIndex: 1000 }}>
            <div className="flex align-items-center">{start}</div>
            <div className="flex-1 flex justify-content-center">
                <TabMenu
                    model={items}
                    activeIndex={activeIndex}
                    onTabChange={(e) => {
                        setActiveIndex(e.index);
                        navigate(items[e.index].path);
                    }}
                />
            </div>
            <div className="flex align-items-center">{end}</div>
        </div>
    )
}
