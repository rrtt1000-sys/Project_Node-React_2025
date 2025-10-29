import React, { useState, useRef } from 'react';
import { Divider } from 'primereact/divider';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';
import { Messages } from 'primereact/messages';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setpPassword] = useState('')

    const navigate = useNavigate();
    const msgs = useRef(null);

    const login = async () => {
        try {
            const res = await axios.post('http://localhost:5004/api/auth/login', { username, password })
            console.log("ok");
            msgs.current.clear();
            msgs.current.show([
                { sticky: true, severity: 'success', summary: 'success', detail: res.data.message, closable: false },
            ]);
            localStorage.removeItem("token")
            localStorage.setItem("token", res.data.token)
            setTimeout(() => {
                
                window.location.reload(navigate("/all"));
            }, 1000);
        }
        catch (error) {
            const m = error.response?.data?.message || "שגיאה לא ידועה";
            console.log(error.response?.data?.status);
            console.log(error.response?.data?.message)

            msgs.current.clear();
            msgs.current.show([
                { sticky: true, severity: 'error', summary: 'Error', detail: m, closable: false },
            ]);
        }
    }

    return (
        <div className="card" >
            <Messages ref={msgs} />
            <div className="flex flex-column md:flex-row">
                <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Username</label>
                        <InputText id="username" type="text" className="w-12rem" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Password</label>
                        <InputText id="password" type="password" className="w-12rem" value={password} onChange={(e) => setpPassword(e.target.value)} />
                    </div>
                    <Button label="Login" icon="pi pi-user" className="w-10rem mx-auto" onClick={() => login()}></Button>
                </div>
                <div className="w-full md:w-2">
                    <Divider layout="vertical" className="hidden md:flex">
                        <b>OR</b>
                    </Divider>
                    <Divider layout="horizontal" className="flex md:hidden" align="center">
                        <b>OR</b>
                    </Divider>
                </div>
                <div className="w-full md:w-5 flex align-items-center justify-content-center py-5">
                    <Button label="Sign Up" icon="pi pi-user-plus" severity="success" className="w-10rem" onClick={() => navigate("/register")}></Button>
                </div>
            </div>
        </div>
    )
}
