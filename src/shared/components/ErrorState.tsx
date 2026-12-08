import Button from "@/shared/components/Button";
import EmptyState from "@/shared/components/EmptyState";

const DEFAULT_ERROR_MESSAGE = "도서 정보를 불러오지 못했어요.";

type ErrorStateProps = {
  message?: string;
  onRetry?: () => void;
};

export default function ErrorState({
  message = DEFAULT_ERROR_MESSAGE,
  onRetry,
}: ErrorStateProps) {
  return (
    <EmptyState role="alert" message={message}>
      {onRetry && (
        <Button variant="outline" size="sm" className="mt-4" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </EmptyState>
  );
}
