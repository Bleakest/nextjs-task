import { useState } from "react";
import { trpc } from "@/shared/api";

interface EditEventButtonProps {
  eventId: number;
  onSuccess?: () => void;
}

export function EditEventButton({ eventId, onSuccess }: EditEventButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { data: event } = trpc.event.findUnique.useQuery({ id: eventId });
  const utils = trpc.useContext();
  const updateMutation = trpc.event.update.useMutation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      date: new Date(formData.get("date") as string),
    };

    try {
      await updateMutation.mutateAsync({ id: eventId, ...data });
      setIsOpen(false);
      utils.event.findMany.invalidate();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Ошибка при редактировании события:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="h-10 px-6 font-semibold rounded-md bg-blue-600 text-white align-middle leading-10 hover:bg-blue-700"
      >
        Редактировать
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Редактирование события</h2>

            {event && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block mb-1">Название</label>
                  <input
                    type="text"
                    name="title"
                    defaultValue={event.title}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-1">Описание</label>
                  <textarea
                    name="description"
                    defaultValue={event.description || ""}
                    className="w-full p-2 border rounded"
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block mb-1">Дата</label>
                  <input
                    type="date"
                    name="date"
                    defaultValue={event.date.toISOString().split("T")[0]}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                  >
                    {isLoading ? "Сохранение..." : "Сохранить"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
