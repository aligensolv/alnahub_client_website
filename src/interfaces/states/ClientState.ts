import ApiInterface from "../ApiInterface"
import Client from "../Client"

interface ClientState extends ApiInterface{
    client: Client | null,
    token: string | null
}

export default ClientState