const RadioButton = () => {
    const [skills, setSkills] = useState([]);
    const handleSkills = (e) => {
        if (e.target.checked) {
            setSkills([...skills, e.target.value]);
        }
        else {
            setSkills([...skills.filter((item) => (item != e.target.value))])
        }
    }
    return (

        <>
            <div>
                <h1>Handle Check Boxes</h1>
                <h3>Select Your Skills</h3>
                <input onChange={handleSkills} type="checkbox" id='php' value="php" />
                <label htmlFor="php">php</label>
            </div>
            <div>
                <input onChange={handleSkills} type="checkbox" id='java' value="java" />
                <label htmlFor="java">java</label>
            </div>
            <div>
                <input onChange={handleSkills} type="checkbox" id='javaScript' value="javaScript" />
                <label htmlFor="javaScript">javaScript</label>
                <h1>{skills.toString()}</h1>
            </div>
        </>
    )
}