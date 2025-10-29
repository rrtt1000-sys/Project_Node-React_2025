import React, { useState, useRef, useEffect } from 'react';
import { jwtDecode } from "jwt-decode";
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useNavigate, useParams } from 'react-router-dom';
import { Dropdown } from 'primereact/dropdown';
import { Checkbox } from "primereact/checkbox";
import { Rating } from "primereact/rating";
import axios from 'axios';
// import './Add.css';

export default function Update() {
    const [cost, setCost] = useState('')
    const [region, setRegion] = useState('')
    const [address, setAddress] = useState('')
    const [beds, setBeds] = useState('')
    const [desc, setDesc] = useState('')
    const [details, setDetails] = useState([])
    const [imgurl, setImgurl] = useState('')
    const [rating, setRating] = useState(0)
    const [token, setToken] = useState('');
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { id } = useParams()
    const navigate = useNavigate()
    const toast = useRef(null);
    const show = (a, b, c) => {
        toast.current.show({ severity: a, summary: b, detail: c });
    };
    const regions = [
        { name: 'west', code: 'W' },
        { name: 'north', code: 'N' },
        { name: 'center', code: 'C' }
    ];
    const carouselImages = [
        '/images/img1.jpg',
        '/images/img2.jpg',
        '/images/img3.jpg'
    ];
    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         setCurrentImageIndex((prevIndex) =>
    //             prevIndex === carouselImages.length - 1 ? 0 : prevIndex + 1
    //         );
    //     }, 3000);
    //     // return () => clearInterval(interval);
    //     console.log(id);
    // }, []);

    useEffect(() => {
        const savedToken = localStorage.getItem("token") || '';
        if (savedToken === '') {
            {
                show('warn', 'oops!', "It looks like you're not registered. Please sign up to continue.")
                setTimeout(() => {
                    navigate('/login');
                }, 3500);
            }
        } else {
            try {
                setToken(savedToken);
            } catch (err) {
                console.error("Invalid token", err);
                navigate('/login');
            }
        }
        
    }, []);
    useEffect(() => {
        const fetchApartment = async () => {
            try {
                const response = await axios.get(`http://localhost:3000/apart/${id}`);
                const data = response.data;
    
                setAddress(data.address);
                setCost(data.cost);
                setDesc(data.desc);
                setDetails(data.details);
                setRating(data.rating);
                setRegion({ name: data.region }); 
                setBeds(data.beds);
                setImgurl(data.imgurl);
            } catch (error) {
                console.error("Error fetching apartment:", error);
            }
        };
    
        fetchApartment();
    }, [id]);

    const update = async () => {
        if (!token) {
            show('error', 'Error!', 'User not authenticated')
            return;
        }
        try {
            const decoded = jwtDecode(localStorage.getItem("token"));
            console.log(decoded)
            const res = await axios.put(`http://localhost:5004/api/apart/${id}`, { address, cost, desc, details, rating, region: region.name, beds, imgurl }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            show('success', 'Success!', "Your apartment was updated successfully.")

            setTimeout(() => {
                navigate('/all');
            }, 1000);
        }
        catch (error) {
            const m = error.response?.data?.message || "שגיאה לא ידועה";
            show('error', 'Error!', m)

        }


    }
    const ondetailsChange = (e) => {
        let _details = [...details];

        if (e.checked)
            _details.push(e.value);
        else
            _details.splice(_details.indexOf(e.value), 1);
        setDetails(_details);
    }

    return (
        <div className="card alignItems-center md:flex-row aaa" >
            <Toast ref={toast} />
            {/* <Messages ref={msgs} /> */}
            <div className="flex flex-column md:flex-row bbb">
                <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Address</label>
                        <InputText id="address" type="text" className="w-12rem" value={address} onChange={(e) => setAddress(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Cost</label>
                        <InputText id="cost" type="number" className="w-12rem" value={cost} onChange={(e) => setCost(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Beds</label>
                        <InputText id="beds" type="number" className="w-12rem" value={beds} onChange={(e) => setBeds(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Descreption</label>
                        <InputTextarea id="desc" type="text" className="w-12rem" style={{ height: "80px" }} value={desc} onChange={(e) => setDesc(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Image</label>
                        <InputText id="imgurl" type="text" className="w-12rem" value={imgurl} onChange={(e) => setImgurl(e.target.value)} />
                    </div>
                    <div className="flex flex-wrap justify-content-center align-items-center gap-2">
                        <label className="w-6rem">Region</label>
                        <Dropdown value={region} onChange={(e) => setRegion(e.value)} options={regions} optionLabel="name"
                            placeholder="Select a Region" className="w-full md:w-14rem" />
                    </div>


                    <div className="card flex flex-wrap justify-content-center gap-3">
                        <label className="w-6rem">Details</label><br />
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail1" name="apartment" value="Pool" onChange={ondetailsChange} checked={details.includes('Pool')} />
                            <label htmlFor="detail1" className="ml-2">Pool</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail2" name="apartment" value="Yard" onChange={ondetailsChange} checked={details.includes('Yard')} />
                            <label htmlFor="detail2" className="ml-2">Yard</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail3" name="apartment" value="Parking" onChange={ondetailsChange} checked={details.includes('Parking')} />
                            <label htmlFor="detail3" className="ml-2">Parking</label>
                        </div>
                        <div className="flex align-items-center">
                            <Checkbox inputId="detail4" name="apartment" value="Towels" onChange={ondetailsChange} checked={details.includes('Towels')} />
                            <label htmlFor="detail4" className="ml-2">Towels and bed linens</label>
                        </div>
                    </div>
                    <div className="card flex justify-content-center">
                        <label className="w-6rem">Rating</label>
                        <Rating value={rating} onChange={(e) => setRating(e.value)} cancel={false} />
                    </div>
                    <Button label="Update Apartment" icon="pi pi-plus" className="w-10rem mx-auto" onClick={() => update()}></Button>
                </div>
            </div>
            {/* <div className="w-full md:w-6 flex align-items-center justify-content-center p-4">
                <div className="relative w-[350px] h-[280px] overflow-hidden border-white border-4 rounded-3xl shadow-3">
                    {carouselImages.map((src, index) => (
                        <img
                            key={index}
                            src={src}
                            alt={`Slide ${index}`}
                            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                        />
                    ))}
                </div>
            </div> */}
        </div>
    )
}
