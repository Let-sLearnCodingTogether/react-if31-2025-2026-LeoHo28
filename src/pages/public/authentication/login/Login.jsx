import { useState } from "react"
export default function Login() {
    const [form, setForm] = useState({
        email : "",
        password : ""
    })

    const handleFormChange = (event) => {
        const {name, value} = event.target

        setForm({
            ...form,
            [name] : value
        })
    }
    const handleLogin = async (event) => {
        event.preventeDefault()

        const response = await http.post("/login", form)
        console.log(response);
    }
    


    return <div>
    <form onSubmit={{handleLogin}}>
        {JSON.stringify(form)}
        <Input type ="email" name="email" value={form.email} onChange={handleFormChange} placeholder="Email"/>
        <Input type ="password" name="password" value={form.password} onChange={handleFormChange} placeholder="Password"/>
    <button type="submit">Login</button>
    </form>
    </div>
}