export default function Logo(
    {
        logo = "https://awsimages.detik.net.id/community/media/visual/2019/04/15/0ed3f774-4eb9-4275-b7f2-9b514f9676e9_43.jpeg?w=1200"
    }
){
    return <div>
        <img src={logo} alt={logo} className="roundedrounded-full size-10"  />
    </div>
}