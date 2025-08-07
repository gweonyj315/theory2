import PillButton from "../atom/PillButton.jsx"

const Buttons = () => {
    return <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
        <PillButton content="Account Type"/>
        <PillButton content="Grade"/>
    </div>;
}
 
export default Buttons;