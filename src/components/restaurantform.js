import react, {usestate} from "react";
import {usedata}from "../context/datacontext";
const restaurantform = () => {
    const {addRestaurant} = usedata();
    const[form,setform]=usestate({
        name:"",
        type:"",
        parking:""
    });
    const handlechange=(e)=>{
        e.preventdefault();
        setform({ name: " ", type: "", parking: "" });
    };
    return (
        <form onsubmit={handlesubmit}>
            <h3>Add Restaurant</h3>
                <input
                name="name"
                placeholder="Restaurant Name "
                value={form.name}
                onchange={handlechange}
                required
                />
                <select name="type" value={form.type} onchange={handlechange} required>
                    <option value="">Select Type</option>
                    <option value="cafe">Cafe</option>
                    <option value="fine dining">Fine Dining</option>
                    <option value="fast food">Fast Food</option>
                </select>
                <select name="parking" value={form.parking} onchange={handlechange} required>
                    <option value="">Select Parking Option</option>
                    <option value="available">Available</option>
                    <option value="not available">Not Available</option>
                </select>
                <button type="submit">Add Restaurant</button>
                
                </form>

    );
};
export default restaurantform;  