import { Layout } from "@/components/Layout";
import { useHealthFacilities } from "@/hooks/use-health";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";

export default function HealthConnect() {
  const [search, setSearch] = useState("");
  const { data: facilities, isLoading } = useHealthFacilities();

  const filteredFacilities = facilities?.filter(f => 
    f.name.toLowerCase().includes(search.toLowerCase()) || 
    f.district.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="bg-red-50 p-8 rounded-3xl mb-8 border border-red-100">
        <h1 className="text-3xl font-display font-bold mb-4 text-red-900">Health Connect</h1>
        <p className="text-red-700 mb-6 max-w-xl">
          Quickly find reliable healthcare facilities in your district. Access contact numbers and service lists.
        </p>
        
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 h-5 w-5 text-red-400" />
          <Input 
            className="pl-10 h-12 rounded-xl border-red-200 focus-visible:ring-red-500 bg-white" 
            placeholder="Search by hospital name or district..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredFacilities?.map((facility) => (
            <Card key={facility.id} className="card-hover border-l-4 border-l-red-500">
              <CardHeader className="pb-2">
                <div className="flex justify-between">
                  <Badge variant="outline" className="border-red-200 text-red-700 uppercase text-xs tracking-wider">
                    {facility.type}
                  </Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3 mr-1" />
                    {facility.district}
                  </div>
                </div>
                <CardTitle className="text-xl mt-2">{facility.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center text-sm mb-4">
                   <Phone className="h-4 w-4 mr-2 text-green-600" />
                   <span className="font-mono">{facility.contact || "No contact info"}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {facility.services?.map((service: string) => (
                    <span key={service} className="text-xs bg-gray-100 px-2 py-1 rounded-md text-gray-600">
                      {service}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
          {filteredFacilities?.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No facilities found matching "{search}"
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}
