import React, { useState, useRef, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useNavigate, useParams } from 'react-router-dom';
import { Dropdown } from 'primereact/dropdown';
import { Tag } from 'primereact/tag';

import { Card } from "primereact/card";
import { Rating } from "primereact/rating";
import axios from 'axios';

export default function Single() {
    const [aaa, setAaa] = useState('')
    const [bbb, setBbb] = useState('See owner details')
    const [d, setD] = useState('')
    const [apart, setApart] = useState({});
    const { id } = useParams();
    const navigate = useNavigate()
    useEffect(() => {
        const fetchData = async () => {
            const tok = localStorage.getItem("token");
            let decoded = null;
            if (tok) {
                decoded = jwtDecode(tok);
            }

            const res = await axios.get(`http://localhost:5004/api/apart/${id}`);
            setApart(res.data);
             setD( res.data.details.filter(dd => dd).join(" • "))
            if (decoded && res.data.owner._id === decoded.id) {
                setAaa('yes');
            }
        };

        fetchData();
    }, []);

    const owner = async () => {
        console.log(apart);
        setBbb(apart.owner.name + " email:" + apart.owner.email)
    }
    const deleteApart = async () => {
        try {
            const res = await axios.delete(`http://localhost:5004/api/apart/${id}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            navigate('/all')
        } catch (error) {
            console.log(error);
        }
    }
    return (
        //, , address, , desc, details , , 
        <div className="flex justify-content-center p-4">
            <Card className="w-full md:w-30rem shadow-4 surface-card border-round">
                <div className="flex flex-column align-items-center gap-4">
                    <img
                        src={`/${apart.imgurl}`}
                        alt={apart.name}
                        className="w-18rem h-15rem object-cover border-round shadow-2"
                    />

                    <div className="text-center">
                        <h2 className="text-2xl font-bold">{apart.name}</h2>
                        <div className="text-gray-600">
                            <i className="fa-solid fa-location-dot mr-2" />
                            {apart.region}
                        </div>
                    </div>

                    <Rating value={apart.rating} readOnly cancel={false} />
                    <div className="flex gap-4 justify-content-between w-full px-4">
                        <div className="text-xl font-medium">
                            <i className="fas fa-star mr-2"></i> {apart.desc}
                        </div>
                        
                    </div>
                    <div className="text-xl font-bold text-green-600">
                            {d}
                        </div>
                    <div className="flex gap-4 justify-content-center w-full px-4">
                        <div className="text-xl font-medium">
                            <i className="fas fa-location mr-2"></i> {apart.address} 
                        </div>
                        
                    </div>
                    <div className="flex gap-4 justify-content-between w-full px-4">
                        <div className="text-xl font-medium">
                            <i className="fas fa-bed mr-2"></i> {apart.beds} beds
                        </div>
                        <div className="text-xl font-bold text-green-600">
                            ₪{apart.cost}
                        </div>
                    </div>
                    {aaa ? (<><Button icon="pi pi-trash" className="p-button-rounded" onClick={() => { deleteApart(); }} />
                        <Button icon="pi pi-pencil" className="p-button-rounded" onClick={() => { navigate(`/update/${id}`); }} /></>) :
                        (<Button label={bbb} onClick={() => owner()} className="p-button-sm p-button-text" />)}

                </div>
            </Card>
        </div>
    );
}
