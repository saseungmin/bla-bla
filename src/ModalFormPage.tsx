import { ModalProvider } from './components/modal/modal-context';
import { Button } from './components/ui/button';
import { useFormModal } from './hooks/use-form-modal';

const ModalFormContent = () => {
  const { openFormModal } = useFormModal();

  const handleOpenModal = async () => {
    try {
      const result = await openFormModal({
        title: '사용자 정보 입력',
        description: '아래 정보를 입력해 주세요.',
      });

      if (result) {
        console.log('폼 제출 결과:', result);
      }
    } catch (error) {
      console.error('모달 에러:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto flex justify-center items-center px-4">
        <Button onClick={handleOpenModal} size="lg">
          사용자 정보 입력하기
        </Button>
      </div>
    </div>
  );
};

const ModalFormPage = () => {
  return (
    <ModalProvider>
      <ModalFormContent />
    </ModalProvider>
  );
};

export default ModalFormPage;
