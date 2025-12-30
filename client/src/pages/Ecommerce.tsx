import { Layout } from "@/components/Layout";
import { useProducts, useCreateProduct } from "@/hooks/use-products";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProductSchema } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, Plus, Tag } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Ecommerce() {
  const { data: products, isLoading } = useProducts();
  const { user } = useAuth();
  
  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Made in 237</h1>
          <p className="text-muted-foreground">Support local businesses. Authentic Cameroonian products.</p>
        </div>
        <AddProductDialog disabled={!user} />
      </div>

      {isLoading ? (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[1,2,3,4].map(i => <div key={i} className="h-64 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : (
        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products?.map((product) => (
            <Card key={product.id} className="card-hover overflow-hidden border-0 shadow-md group">
              <div className="aspect-square bg-gray-100 relative">
                {product.imageUrl ? (
                  <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <ShoppingBag className="h-12 w-12" />
                  </div>
                )}
                <Badge className="absolute top-2 left-2 bg-white/90 text-foreground hover:bg-white">
                  {product.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg truncate mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-3 h-10">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-primary text-lg">{product.price.toLocaleString()} FCFA</span>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                 <Button className="w-full opacity-0 group-hover:opacity-100 transition-opacity" size="sm">
                   Contact Seller
                 </Button>
              </CardFooter>
            </Card>
          ))}
          {products?.length === 0 && (
            <div className="col-span-full py-20 text-center text-muted-foreground bg-gray-50 rounded-3xl">
              <ShoppingBag className="h-16 w-16 mx-auto mb-4 opacity-20" />
              <h3 className="text-xl font-medium mb-2">Marketplace is empty</h3>
              <p>Be the first to list a product!</p>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}

function AddProductDialog({ disabled }: { disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const createProduct = useCreateProduct();
  
  const form = useForm({
    resolver: zodResolver(insertProductSchema),
    defaultValues: {
      name: "",
      category: "Fashion",
      description: "",
      price: 0,
      imageUrl: "",
    },
  });

  const onSubmit = (data: any) => {
    createProduct.mutate(data, {
      onSuccess: () => {
        toast({ title: "Product Listed", description: "Your item is now in the marketplace." });
        setOpen(false);
        form.reset();
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="btn-secondary" disabled={disabled}>
          <Tag className="mr-2 h-4 w-4" />
          Sell Product
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>List a Product</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Handmade Bamenda Fabric" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Fashion">Fashion</SelectItem>
                        <SelectItem value="Food">Food & Drink</SelectItem>
                        <SelectItem value="Art">Art & Craft</SelectItem>
                        <SelectItem value="Electronics">Electronics</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (FCFA)</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={e => field.onChange(Number(e.target.value))} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="imageUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} value={field.value || ""} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your product..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={createProduct.isPending}>
              {createProduct.isPending ? "Listing..." : "List Product"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
