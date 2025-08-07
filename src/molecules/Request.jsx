import Caption from "../atom/Caption"

const Request = ({time, requestor}) => {
    return <div
        style={{display:"flex", flexDirection:"row", gap:"20px", alignItems:"center"}}
    >
        <Caption color={"gray"} contents={"Requested at:"}/>
        <Caption color={"black"} contents={time}/>
        <Caption color={"gray"} contents={"by"}/>
        <Caption color={"black"} contents={requestor}/>
    </div>;
}
 
export default Request;