import AppLayout from '../components/Layout.jsx'
import AppCard from '../components/Card.jsx'


function Dashboard(){

    return (
        <div>

        <AppLayout title = "pass">
            <h1>Cards</h1>
            <AppCard  />
        </AppLayout>

        </div>
    )
}

export default Dashboard