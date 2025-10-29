import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { Toast } from 'primereact/toast';
// import { Messages } from 'primereact/messages';
import { classNames } from 'primereact/utils';
import { InputText } from 'primereact/inputtext';
import { Menubar } from 'primereact/menubar';
import { Dropdown } from 'primereact/dropdown';
import axios from 'axios';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'primeflex/primeflex.css';

export default function All() {
    const [products, setProducts] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [layout, setLayout] = useState('grid');
    const [searches, setSearches] = useState({ s1: '', s2: '', s3: '' });
    const [dtoken, setDtoken] = useState('')
    const toast = useRef(null);
    // const msgs = useRef(null);
    const navigate = useNavigate()
   
    const regions = [
        { label: 'All', value: null },
        { label: 'West', value: 'west' },
        { label: 'North', value: 'north' },
        { label: 'Center', value: 'center' }
    ]
    const start = (
        <div className="flex align-items-center gap-2">
            <div><i className="pi pi-filter" /> Filter</div>
            <InputText
                placeholder="Max Cost"
                type="number"
                className="w-8rem sm:w-auto"
                value={searches.s1}
                onChange={(e) => setSearches({ s1: e.target.value, s2: searches.s2, s3: searches.s3 })}
            />
            <InputText
                placeholder="Min Beds"
                type="number"
                className="w-8rem sm:w-auto"
                value={searches.s2}
                onChange={(e) => setSearches({ s1: searches.s1, s2: e.target.value, s3: searches.s3 })}
            />
            <Dropdown
                options={regions}
                optionLabel="label"
                optionValue="value"
                placeholder="Select Region"
                className="w-8rem sm:w-auto"
                value={searches.s3}
                onChange={(e) => setSearches({ s1: searches.s1, s2: searches.s2, s3: e.target.value })}
            />
        </div>
    );

    const end = (
        <div className="flex align-items-center gap-2">
            <Button label='Reset' onClick={() => {
                setSearches({ s1: '', s2: "", s3: "" })
            }}></Button>
        </div>
    )
    useEffect(() => {
        allProd();
        const token = localStorage.getItem("token") || '';
        if (token) {
            setDtoken(jwtDecode(token))
        }

    }, []);

    useEffect(() => {
        let filtered = allProducts;

        if (searches.s1) {
            filtered = filtered.filter(p => p.cost <= parseInt(searches.s1));
        }

        if (searches.s2) {
            filtered = filtered.filter(p => p.beds >= parseInt(searches.s2));
        }

        if (searches.s3) {
            filtered = filtered.filter(p =>
                p.region === searches.s3
            );
        }

        setProducts(filtered);
    }, [searches, allProducts]);


    const allProd = async () => {
        const res = await axios.get('http://localhost:5004/api/apart');
        if (res.status === 200) {
            const data = res.data;
            setAllProducts(data);
            setProducts(data);
        }
    };

    const show = () => {
        toast.current.show({ severity: 'info', summary: 'Oops!', detail: 'This apartment already exsist in your favorites list' });
    };
    const show2 = () => {
        toast.current.show({ severity: 'success', summary: 'Good!', detail:  "This apartment was added successfully to your favorite list." });
    };
    const addFavorite = async (product) => {
        const res = await axios.get(`http://localhost:5004/api/user/${dtoken.id}`);
        const fav = res.data.fav
        if (fav) {
            const favf = fav.find((i) => i._id === product._id)
            if (favf) {
                show()
                return
            }
        }

        try {
            await axios.put(`http://localhost:5004/api/user/${dtoken.id}`, { apartId: product._id });
            show2()
        }
        catch (error) {
            console.log(error)
        }
    }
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
                <img className="w-9 sm:w-16rem xl:w-10rem shadow-2 mx-auto border-round" src={`/${product.imgurl}`} alt={product.name} onClick={()=>{navigate(`/singel/${product._id}`); console.log(product._id);}}/>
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

                    </div>
                    {dtoken ? (<Button icon="pi pi-heart" id="fav" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => { addFavorite(product) }} />) :
                        (<Button label='login to save in favorites' onClick={() => navigate('/login')} className="p-button-sm p-button-text" />)}
                </div>
            </div>
        </div>
    );

    const gridItem = (product) => (
        <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product._id}>
            <div className="p-4 border-1 surface-border surface-card border-round">
                <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                    <div className="flex align-items-center gap-2">
                        <i className="fa-solid fa-location-dot" />
                        <span className="font-semibold">{product.region}</span>
                    </div>
                    <Tag value={product.inventoryStatus} severity={getSeverity(product)} />
                </div>
                <div className="flex flex-column align-items-center gap-3 py-5">
                    <img className="w-9 shadow-2 border-round" src={`/${product.imgurl}`} alt={product.name} style={{ minHeight: "215px" }} onClick={()=>{navigate(`/singel/${product._id}`); console.log(product);}}/>
                    <Rating value={product.rating} readOnly cancel={false} />
                </div>
                <div className="flex align-items-center justify-content-center">
                    <span className="text-2xl font-semibold" style={{ height: "30px" }}><i className="fas fa-bed"></i> {product.beds}</span>
                </div>
                <div className="flex align-items-center justify-content-between">
                    <span className="text-2xl font-semibold"><i className="fas fa-nis"></i>₪{product.cost}</span>
                    {dtoken ? (<Button icon="pi pi-heart" id="fav" className="p-button-rounded" disabled={product.inventoryStatus === 'OUTOFSTOCK'} onClick={() => { addFavorite(product) }} />) :
                        (<Button label='login to save in favorites' onClick={() => navigate('/login')} className="p-button-sm p-button-text" />)}
                </div>
            </div>
        </div>
    );

    const itemTemplate = (product, layout, index) => {
        if (!product) return;
        return layout === 'list' ? listItem(product, index) : gridItem(product);
    };

    const listTemplate = (products, layout) => (
        <div className="grid grid-nogutter">
            {products.map((product, index) => itemTemplate(product, layout, index))}
        </div>
    );

    const header = () => (
        <div className="flex justify-content-end">
            <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
        </div>
    );

    return (
        <div className="card" style={{ backgroundColor: "#00AEB4", display: "flex", flexDirection: "column" }}>
            <Menubar start={start} end={end} />
            {/* <Messages ref={msgs}/> */}
            <Toast ref={toast} />
            <DataView value={products} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>
    );
}
