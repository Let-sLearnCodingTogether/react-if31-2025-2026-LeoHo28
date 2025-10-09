export default function UserProfile(
    {
        avatar = "https://assets.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/baliexpress/2022/06/Luhut-Binsar-Pandjaitan.jpeg", 
    username = "Tanmpa nama", 
    email = "Tanpa email"
}
){
    return <div className="flex items-center space-x-3">
        <div>
        <img src={avatar} className="rounded-full size-10" alt={username}/>
        </div>
    <div>
         <div className="font-bold capitalize">{username}</div>
         <div className="text-xs italic">{email}</div>
         <div></div>
        </div>
    </div>
}