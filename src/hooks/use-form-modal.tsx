import { UserForm, type UserFormData } from '../components/forms/user-form';
import { Modal } from '../components/modal/modal';
import { useModal } from '../components/modal/modal-context';

export interface FormModalOptions {
  title: string;
  description?: string;
  initialData?: Partial<UserFormData>;
}

export const useFormModal = () => {
  const { openModal } = useModal();

  const openFormModal = (
    options: FormModalOptions,
  ): Promise<UserFormData | null> => {
    const ModalComponent = () => {
      const { closeModal } = useModal();

      const handleSubmit = (data: UserFormData) => {
        closeModal(data);
      };

      const handleCancel = () => {
        closeModal(null);
      };

      return (
        <Modal
          title={options.title}
          description={options.description}
          onClose={handleCancel}
        >
          <UserForm
            initialData={options.initialData}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </Modal>
      );
    };

    return openModal<UserFormData | null>(
      {
        title: options.title,
        description: options.description,
      },
      <ModalComponent />,
    );
  };

  return { openFormModal };
};
