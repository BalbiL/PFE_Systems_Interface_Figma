import { useState } from 'react';
import { Plus, Edit, Trash2, Camera } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Pet {
  id: number;
  name: string;
  type: 'cat' | 'dog';
  breed: string;
  age: number;
  weight: number;
  dailyAmount: number;
  image: string;
  recognitionStatus: 'active' | 'training' | 'inactive';
  faceImages: number;
}

export function Pets() {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: 1,
      name: 'Whiskers',
      type: 'cat',
      breed: 'Orange Tabby',
      age: 3,
      weight: 4.5,
      dailyAmount: 180,
      image: 'https://images.unsplash.com/photo-1702914954859-f037fc75b760?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBjYXQlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjQyMTU5MTB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      recognitionStatus: 'active',
      faceImages: 47,
    },
    {
      id: 2,
      name: 'Max',
      type: 'dog',
      breed: 'Golden Retriever',
      age: 5,
      weight: 28,
      dailyAmount: 480,
      image: 'https://images.unsplash.com/photo-1734966213753-1b361564bab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjByZXRyaWV2ZXIlMjBkb2d8ZW58MXx8fHwxNzY0MTUyMjY4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      recognitionStatus: 'active',
      faceImages: 52,
    },
    {
      id: 3,
      name: 'Luna',
      type: 'cat',
      breed: 'Russian Blue',
      age: 2,
      weight: 3.8,
      dailyAmount: 160,
      image: 'https://images.unsplash.com/photo-1713823799447-29d709183606?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmF5JTIwY2F0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MjA1NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      recognitionStatus: 'training',
      faceImages: 12,
    },
  ]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newPet, setNewPet] = useState({
    name: '',
    type: 'cat' as 'cat' | 'dog',
    breed: '',
    age: '',
    weight: '',
    dailyAmount: '',
  });

  const handleAddPet = () => {
    // In a real app, this would save to backend and handle image upload
    setIsAddDialogOpen(false);
    setNewPet({
      name: '',
      type: 'cat',
      breed: '',
      age: '',
      weight: '',
      dailyAmount: '',
    });
  };

  const getStatusBadge = (status: Pet['recognitionStatus']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-600 text-white hover:bg-green-700">Active</Badge>;
      case 'training':
        return <Badge className="bg-amber-600 text-white hover:bg-amber-700">Training</Badge>;
      case 'inactive':
        return <Badge variant="outline">Inactive</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-foreground">Pet Management</h2>
          <p className="text-muted-foreground">Manage your pets and their facial recognition profiles</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Add Pet
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Pet</DialogTitle>
              <DialogDescription>
                Add your pet's details and upload photos for facial recognition training.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Pet Name</Label>
                <Input
                  id="name"
                  placeholder="Enter pet name"
                  value={newPet.name}
                  onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Type</Label>
                <Select value={newPet.type} onValueChange={(value) => setNewPet({ ...newPet, type: value as 'cat' | 'dog' })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cat">Cat</SelectItem>
                    <SelectItem value="dog">Dog</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="breed">Breed</Label>
                  <Input
                    id="breed"
                    placeholder="Breed"
                    value={newPet.breed}
                    onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="age">Age (years)</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Age"
                    value={newPet.age}
                    onChange={(e) => setNewPet({ ...newPet, age: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    placeholder="Weight"
                    value={newPet.weight}
                    onChange={(e) => setNewPet({ ...newPet, weight: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dailyAmount">Daily Food (g)</Label>
                  <Input
                    id="dailyAmount"
                    type="number"
                    placeholder="Amount"
                    value={newPet.dailyAmount}
                    onChange={(e) => setNewPet({ ...newPet, dailyAmount: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Profile Photos</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground mb-1">Click to upload photos</p>
                  <p className="text-xs text-muted-foreground">Upload 10-20 photos for better recognition</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddPet}>Add Pet</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Pets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pets.map((pet) => (
          <Card key={pet.id} className="overflow-hidden">
            <div className="relative h-48 bg-secondary">
              <ImageWithFallback
                src={pet.image}
                alt={pet.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                {getStatusBadge(pet.recognitionStatus)}
              </div>
            </div>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{pet.name}</CardTitle>
                  <CardDescription>{pet.breed}</CardDescription>
                </div>
                <Badge variant="outline" className="capitalize">
                  {pet.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Age</p>
                  <p className="text-foreground">{pet.age} years</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Weight</p>
                  <p className="text-foreground">{pet.weight} kg</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Daily Food</p>
                  <p className="text-foreground">{pet.dailyAmount}g</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Face Images</p>
                  <p className="text-foreground">{pet.faceImages} photos</p>
                </div>
              </div>

              {pet.recognitionStatus === 'training' && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-xs text-amber-900">
                    Training in progress. Add more photos for better accuracy.
                  </p>
                  <div className="mt-2 h-1.5 bg-amber-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-600 rounded-full"
                      style={{ width: `${(pet.faceImages / 20) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
                <Button variant="outline" className="flex-1 gap-2">
                  <Camera className="w-4 h-4" />
                  Photos
                </Button>
                <Button variant="outline" size="icon" className="text-destructive hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="bg-secondary/50 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <Camera className="w-5 h-5 text-primary mt-0.5" />
            <div>
              <h4 className="text-foreground mb-1">Tips for Better Recognition</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Upload 10-20 clear photos of your pet's face from different angles</li>
                <li>• Ensure good lighting and focus on facial features</li>
                <li>• Include photos with different expressions and positions</li>
                <li>• The system will automatically train and improve over time</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
