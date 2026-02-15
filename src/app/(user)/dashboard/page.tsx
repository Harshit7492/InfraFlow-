
import { Button } from "@/components/ui/button"

function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <Button>
            Toggle Sidebar
          </Button>
        </div>

      </div>
    </main>
  )
}

export default HomePage
