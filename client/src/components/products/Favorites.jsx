import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { DataView } from 'primereact/dataview';
// import { Messages } from 'primereact/messages';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import axios from 'axios';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'primeflex/primeflex.css';

export default function Favorites() {
    const [products, setProducts] = useState([]);
    const toast = useRef(null);

    const navigate = useNavigate()
   
    const show = () => {
        toast.current.show({ severity: 'warn', summary: 'Oops!', detail: 'Login to save and see your favorites' });
    };
    const deleteFavorite = async (product) => {
        try {
            const dtoken = jwtDecode(localStorage.getItem("token"));
            const res = await axios.delete(`http://localhost:5004/api/user/${dtoken.id}`, {
                data: { apartId: product._id }
            });
            
            await allProd()
        } catch (error) {
            console.log(error);
        }
    };
    const allProd = async () => {
        const dtoken = jwtDecode(localStorage.getItem("token"));
        const res = await axios.get(`http://localhost:5004/api/user/${dtoken.id}`);
        if (res.status === 200) {
            const data = res.data.fav;
            setProducts(data);
        }
    };

    useEffect(() => {
        const t = localStorage.getItem("token") || ''

        if (!t) {
            // msgs.current.clear();
            // msgs.current.show([
            //     { sticky: true, severity: 'error', summary: 'Error', detail: 'User not authenticated', closable: false },
            // ]);
            show()
            setTimeout(() => {
                navigate('/login')
            }, 3000);
            return;
        }
        allProd();
    }, []);


    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';
            case 'LOWSTOCK':
                return 'warning';
            case 'OUTOFSTOCK':
                return 'danger';
            default:
                return null;
        }
    };

    const listItem = (product, index) => (
        <div className="col-12" key={product._id}>
            <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 mx-auto border-round" src={`/${product.imgurl}`} alt={product.name} />
                <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                    <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                        <span className="text-2xl font-semibold"><i className="fas fa-bed" /> {product.beds}</span>
                        <Rating value={product.rating} readOnly cancel={false} />
                        <div className="flex align-items-center gap-3">
                            <span className="flex align-items-center gap-2">
                                <i className="fa-solid fa-location-dot" />
                                <span className="font-semibold">{product.region}</span>
                            </span>
                            <Tag value={product.inventoryStatus} severity={getSeverity(product)} />
                        </div>

                    </div>
                    <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                        <span className="text-2xl font-semibold">₪{product.cost}</span>
                        <Button icon="pi pi-trash" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => { deleteFavorite(product) }} />
                    </div>
                </div>
            </div>
        </div>
    );

    const itemTemplate = (product, index) => {
        if (!product) return;
        return listItem(product, index)

    };

    const listTemplate = (products) => (
        <div className="grid grid-nogutter">
            {products.map((product, index) => itemTemplate(product, index))}
        </div>
    );


    return (
        <div className="card" style={{ backgroundColor: "#00AEB4", display: "flex", flexDirection: "column" }}>
            {/* <Messages ref={msgs} /> */}
            <Toast ref={toast} />
            <DataView value={products} listTemplate={listTemplate} />
        </div>
    );
}
