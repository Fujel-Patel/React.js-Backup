import { useState } from "react";

const RadioButton = () => {
    const [gender, setGender] = useState('')
    return (
        <>
            <h1>Raido-Button</h1>
            <h3>Select Gender</h3>
            <input  type="radio" onChange={(e) => setGender(e.target.value)} name="gender" value={"male"} id="male" checked={gender == "male"} />
            <label htmlFor="male">male</label>
            <input type="radio" onChange={(e) => setGender(e.target.value)} name="gender" value={"female"} id="female" checked={gender == "female"} />
            <label htmlFor="female">female</label>
            <h2>Selected Gender : {gender}</h2>
            <br /> <br />
            <h1>Select City</h1>
            <select name="" id="">
                <option value="Noida">Noida</option>
                <option value="Bharuch">Bharuch</option>
                <option value="Vadodara">Vadodara</option>
                <option value="Surat">Surat</option>
            </select>
        </>
    )
}

export default RadioButton;