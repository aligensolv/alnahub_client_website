import { useTranslation } from "react-i18next"

const CompanyBrand = ({ visualized = true }) => {
  const [t] = useTranslation()

  if(!visualized) return null

  return (
    <div
        style={{ position: 'fixed', bottom: 48, right: 24, display:'flex', userSelect: 'none', 
        justifyContent: 'space-between', alignItems: 'center', flexDirection: 'column' }}
    >
        <img src="/gensolv.png" alt="Company Logo" style={{ width: 80 }} />
        <p style={{ margin: 0, fontSize: 12 }}>{t('developed_by')}</p>
    </div>
  )
}

export default CompanyBrand