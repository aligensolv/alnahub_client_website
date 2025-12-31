import CompanyBrand from "../../components/CompanyBrand"
import Navbar from "../../components/navbar"
import { useAppSelector } from "../../hooks/hooks"
import HorizontalCategoryList from "./components/EligibleProductsList"
import SiteServicesOptions from "./components/SiteServicesOption"
import UpdateData from "./components/UpdateData"

const HomePage = () => {
  const client = useAppSelector(state => state.client_reducer.client)
  return (
    <>
        <Navbar visualize_logo={false}/>
        <UpdateData />
        {
            client && <HorizontalCategoryList />
        }
        {
            client && <SiteServicesOptions />
        }
        

        <CompanyBrand />

    </>
  )
}

export default HomePage