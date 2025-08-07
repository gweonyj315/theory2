import SubTitle from "../atom/SubTitle.jsx";
import ProfileImage from "../atom/ProfileImage.jsx"

const PartnerInfo = ({number, src, name}) => {
    return <div style={{display:"flex", flexDirection:"row", gap:"5px"}}>
        <SubTitle title={number}/>
        <ProfileImage src={src}/>
        <SubTitle title={name}/>
    </div>;
}
 
export default PartnerInfo;