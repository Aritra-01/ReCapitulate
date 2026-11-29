import {
  useNotes,
  useCreateNote,
  useUpdateNote,
  useDeleteNote,
} from "@/hooks/useNotes";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
} from "@/components/ui/Dropdown";
import { toast } from "@/hooks/useToast";
import { formatDate } from "@/lib/utils";
import type { Note } from "@/lib/types";
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  ChevronDown,
  Search,
  Tag,
  Save,
  X,
  Loader2,
  Clock,
} from "lucide-react";
import { useState } from "react";

export function NotesPage() {
  const [search, setSearch] = useState("");
  const [filterSubject, setFilterSubject] = useState("");
  const [filterTag, setFilterTag] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    subject_id: "",
    tags: "" as string,
  });

  const {
    data: notes,
    isLoading,
    refetch,
  } = useNotes(undefined, { limit: 100 });
  const createMutation = useCreateNote();
  const updateMutation = useUpdateNote();
  const deleteMutation = useDeleteNote();

  const allTags = [...new Set(notes?.items?.flatMap((n) => n.tags || []))];

  const filteredNotes =
    notes?.items?.filter((note) => {
      const matchesSearch =
        !search ||
        note.title?.toLowerCase().includes(search.toLowerCase()) ||
        note.content?.toLowerCase().includes(search.toLowerCase());
      const matchesSubject =
        !filterSubject || note.subject_id === filterSubject;
      const matchesTag = !filterTag || note.tags?.includes(filterTag);
      return matchesSearch && matchesSubject && matchesTag;
    }) || [];

  const subjects = [
    ...new Set(
      notes?.items
        ?.map((n) => n.subject)
        .filter((s): s is { id: string; name: string } => s !== null),
    ),
  ].map((s) => ({ id: s.id, name: s.name }));

  const resetForm = () => {
    setFormData({ title: "", content: "", subject_id: "", tags: "" });
    setEditingNote(null);
    setShowCreate(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEditing = !!editingNote;

    try {
      if (isEditing) {
        await updateMutation.mutateAsync({
          id: editingNote.id,
          data: {
            title: formData.title,
            content: formData.content,
            subject_id: formData.subject_id || undefined,
            tags: formData.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
          },
        });
        toast({
          title: "Updated",
          description: "Note saved successfully",
          variant: "success",
        });
      } else {
        await createMutation.mutateAsync({
          title: formData.title,
          content: formData.content,
          subject_id: formData.subject_id || undefined,
          tags: formData.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        });
        toast({
          title: "Created",
          description: "Note created successfully",
          variant: "success",
        });
      }
      resetForm();
      refetch();
    } catch (error) {
      toast({
        title: "Error",
        description: isEditing
          ? "Failed to update note"
          : "Failed to create note",
        variant: "danger",
      });
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setFormData({
      title: note.title || "",
      content: note.content || "",
      subject_id: note.subject_id || "",
      tags: note.tags?.join(", ") || "",
    });
    setShowCreate(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this note?")) return;
    try {
      await deleteMutation.mutateAsync(id);
      toast({
        title: "Deleted",
        description: "Note removed",
        variant: "success",
      });
      refetch();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete note",
        variant: "danger",
      });
    }
  };

  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
        </div>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4 h-32" />
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Notes</h1>
          <p className="text-muted-foreground">
            {notes?.total || 0} note{notes?.total !== 1 ? "s" : ""} saved
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setShowCreate(true);
          }}
        >
          <Plus className="h-4 w-4 mr-2" /> New Note
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="flex h-10 w-[200px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <select
              value={filterTag}
              onChange={(e) => setFilterTag(e.target.value)}
              className="flex h-10 w-[180px] items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">All Tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  #{tag}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Create/Edit Form */}
      {(showCreate || editingNote) && (
        <Card>
          <CardHeader>
            <CardTitle>{editingNote ? "Edit Note" : "Create Note"}</CardTitle>
            <CardDescription>
              {editingNote
                ? "Update your note"
                : "Write a new note for future reference"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter note title"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">
                  Content
                </label>
                <Textarea
                  value={formData.content}
                  onChange={(e) =>
                    setFormData({ ...formData, content: e.target.value })
                  }
                  placeholder="Write your note here..."
                  className="min-h-[150px]"
                  required
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Subject (optional)
                  </label>
                  <select
                    value={formData.subject_id}
                    onChange={(e) =>
                      setFormData({ ...formData, subject_id: e.target.value })
                    }
                    className="flex h-10 w-full items-center rounded-lg border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">None</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tags (comma separated)
                  </label>
                  <Input
                    value={formData.tags}
                    onChange={(e) =>
                      setFormData({ ...formData, tags: e.target.value })
                    }
                    placeholder="important, review, formula"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  {editingNote ? "Update" : "Create"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  <X className="h-4 w-4 mr-2" /> Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Notes List */}
      {filteredNotes.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">
              {search || filterSubject || filterTag
                ? "No notes match your filters"
                : "No notes yet"}
            </h3>
            <p className="text-muted-foreground mb-4">
              {search || filterSubject || filterTag
                ? "Try adjusting your search or filters"
                : "Create your first note to save important concepts, formulas, or reminders"}
            </p>
            {!search && !filterSubject && !filterTag && (
              <Button
                onClick={() => {
                  resetForm();
                  setShowCreate(true);
                }}
              >
                <Plus className="h-4 w-4 mr-2" /> Create Note
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotes.map((note) => (
            <Card
              key={note.id}
              className="hover:border-primary/50 transition-colors"
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-lg">
                        {note.title || "Untitled"}
                      </h3>
                      {note.subject && (
                        <Badge variant="outline">{note.subject.name}</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground line-clamp-3 mb-3">
                      {note.content}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {note.updated_at
                          ? formatDate(note.updated_at)
                          : note.created_at && formatDate(note.created_at)}
                      </span>
                      {note.tags && note.tags.length > 0 && (
                        <div className="flex items-center gap-1">
                          <Tag className="h-3.5 w-3.5" />
                          {note.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs"
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Dropdown>
                      <DropdownTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </DropdownTrigger>
                      <DropdownContent align="end">
                        <DropdownItem onClick={() => handleEdit(note)}>
                          <Edit className="h-4 w-4 mr-2" /> Edit
                        </DropdownItem>
                        <DropdownSeparator />
                        <DropdownItem
                          onClick={() => handleDelete(note.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4 mr-2" /> Delete
                        </DropdownItem>
                      </DropdownContent>
                    </Dropdown>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
