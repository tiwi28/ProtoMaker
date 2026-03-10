import { useState } from 'react';
import { Plus, User, Trash2, Edit2, Check, X, TrendingUp, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { ChildProfile, User as UserType } from '@/types';

interface FamilyProps {
  user: UserType | null;
  onAddChild: (child: Omit<ChildProfile, 'id'>) => Promise<{ success: boolean; error?: string }>;
  onUpdateChild: (childId: string, updates: Partial<ChildProfile>) => Promise<{ success: boolean; error?: string }>;
  onRemoveChild: (childId: string) => Promise<{ success: boolean; error?: string }>;
}

export function Family({ user, onAddChild, onUpdateChild, onRemoveChild }: FamilyProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [editingChild, setEditingChild] = useState<string | null>(null);
  const [newChild, setNewChild] = useState({ name: '', age: '' });
  const [editData, setEditData] = useState({ name: '', age: '' });

  const handleAdd = async () => {
    if (!newChild.name.trim() || !newChild.age) return;
    
    const result = await onAddChild({
      name: newChild.name,
      age: parseInt(newChild.age),
      avatar: newChild.name.charAt(0).toUpperCase(),
    });

    if (result.success) {
      setNewChild({ name: '', age: '' });
      setIsAdding(false);
    }
  };

  const handleEdit = (child: ChildProfile) => {
    setEditingChild(child.id);
    setEditData({ name: child.name, age: child.age.toString() });
  };

  const handleSaveEdit = async (childId: string) => {
    const result = await onUpdateChild(childId, {
      name: editData.name,
      age: parseInt(editData.age),
    });

    if (result.success) {
      setEditingChild(null);
    }
  };

  const handleRemove = async (childId: string) => {
    if (confirm('Are you sure you want to remove this child profile?')) {
      await onRemoveChild(childId);
    }
  };

  const children = user?.children || [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-['Nunito'] font-bold text-3xl text-[#1A1A2E] mb-2">
          Family
        </h1>
        <p className="text-gray-600">
          Manage your children&apos;s profiles and track their progress.
        </p>
      </div>

      {/* Add Child Button */}
      {!isAdding && (
        <Button
          onClick={() => setIsAdding(true)}
          className="bg-[#FF6B35] text-white hover:bg-[#e55a2b]"
        >
          <Plus className="mr-2 h-4 w-4" />
          Add Child
        </Button>
      )}

      {/* Add Child Form */}
      {isAdding && (
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-4">
            Add a Child
          </h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="childName" className="text-gray-700 mb-2 block">
                Name
              </Label>
              <Input
                id="childName"
                type="text"
                value={newChild.name}
                onChange={(e) => setNewChild({ ...newChild, name: e.target.value })}
                placeholder="Emma"
                className="bg-white border-2 border-gray-200 text-[#1A1A2E] focus:border-[#FF6B35] focus:ring-0 rounded-xl"
              />
            </div>
            <div>
              <Label htmlFor="childAge" className="text-gray-700 mb-2 block">
                Age
              </Label>
              <Input
                id="childAge"
                type="number"
                min="5"
                max="18"
                value={newChild.age}
                onChange={(e) => setNewChild({ ...newChild, age: e.target.value })}
                placeholder="10"
                className="bg-white border-2 border-gray-200 text-[#1A1A2E] focus:border-[#FF6B35] focus:ring-0 rounded-xl"
              />
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleAdd}
              className="bg-[#FF6B35] text-white hover:bg-[#e55a2b]"
            >
              <Check className="mr-2 h-4 w-4" />
              Add
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setIsAdding(false);
                setNewChild({ name: '', age: '' });
              }}
              className="border-gray-200 text-gray-600"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Children List */}
      <div className="grid md:grid-cols-2 gap-6">
        {children.length === 0 ? (
          <div className="md:col-span-2 bg-white rounded-2xl p-12 text-center border border-gray-100">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <User className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
              No children added yet
            </h3>
            <p className="text-gray-500 mb-4">
              Add your first child to start tracking their progress.
            </p>
            <Button
              onClick={() => setIsAdding(true)}
              className="bg-[#FF6B35] text-white hover:bg-[#e55a2b]"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Child
            </Button>
          </div>
        ) : (
          children.map((child) => (
            <div key={child.id} className="bg-white rounded-2xl p-6 border border-gray-100">
              {editingChild === child.id ? (
                // Edit Mode
                <div>
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <Label className="text-gray-700 mb-2 block">Name</Label>
                      <Input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="bg-white border-2 border-gray-200 text-[#1A1A2E] focus:border-[#FF6B35] focus:ring-0 rounded-xl"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 mb-2 block">Age</Label>
                      <Input
                        type="number"
                        value={editData.age}
                        onChange={(e) => setEditData({ ...editData, age: e.target.value })}
                        className="bg-white border-2 border-gray-200 text-[#1A1A2E] focus:border-[#FF6B35] focus:ring-0 rounded-xl"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      onClick={() => handleSaveEdit(child.id)}
                      className="bg-[#10B981] text-white hover:bg-[#0ea371]"
                    >
                      <Check className="mr-2 h-4 w-4" />
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setEditingChild(null)}
                      className="border-gray-200 text-gray-600"
                    >
                      <X className="mr-2 h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                // View Mode
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#FFD23F] flex items-center justify-center">
                        <span className="text-white font-bold text-xl">{child.avatar}</span>
                      </div>
                      <div>
                        <h3 className="font-['Nunito'] font-bold text-xl text-[#1A1A2E]">{child.name}</h3>
                        <p className="text-gray-500">Age {child.age}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(child)}
                        className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1A1A2E]"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleRemove(child.id)}
                        className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Stats */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center">
                        <Package className="h-5 w-5 text-[#10B981]" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-[#1A1A2E]">{child.progress?.completedBuilds || 0}</p>
                        <p className="text-xs text-gray-500">Builds completed</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#3B82F6]/10 flex items-center justify-center">
                        <TrendingUp className="h-5 w-5 text-[#3B82F6]" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-[#1A1A2E]">{child.progress?.totalHours || 0}h</p>
                        <p className="text-xs text-gray-500">Learning hours</p>
                      </div>
                    </div>
                  </div>

                  {/* Subscription Status */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Plan</span>
                      <span className={`
                        px-3 py-1 rounded-full text-xs font-medium
                        ${child.subscriptionTier === 'builder' 
                          ? 'bg-[#FF6B35]/10 text-[#FF6B35]' 
                          : child.subscriptionTier === 'innovator'
                          ? 'bg-[#3B82F6]/10 text-[#3B82F6]'
                          : 'bg-gray-100 text-gray-500'
                        }
                      `}>
                        {child.subscriptionTier 
                          ? `${child.subscriptionTier.charAt(0).toUpperCase() + child.subscriptionTier.slice(1)} Plan` 
                          : 'No plan'
                        }
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Info Box */}
      <div className="bg-[#FFF9E6] rounded-2xl p-6 border border-[#FFD23F]/20">
        <h3 className="font-['Nunito'] font-bold text-lg text-[#1A1A2E] mb-2">
          Coming Soon
        </h3>
        <p className="text-gray-600 text-sm">
          Soon you&apos;ll be able to assign different subscription plans to each child and 
          track their individual progress through the curriculum.
        </p>
      </div>
    </div>
  );
}
