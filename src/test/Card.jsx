import {Check} from "lucide-react"

const Card = ({color, desc})=>{
    return <div style={{color:"blue", display:"flex", flexDirection:"row", gap:"5px"}}>
        <Check color={color}/>
        <div>{desc}</div>
    </div>
}

export default Card;