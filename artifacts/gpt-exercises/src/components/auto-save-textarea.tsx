import { useState, useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useListResponses, 
  useSaveResponse, 
  useUpdateResponse,
  getListResponsesQueryKey,
  getGetProgressQueryKey
} from "@workspace/api-client-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface AutoSaveTextareaProps {
  exerciseNumber: number;
  fieldKey: string;
  label: string;
  placeholder?: string;
  className?: string;
}

export function AutoSaveTextarea({ 
  exerciseNumber, 
  fieldKey, 
  label, 
  placeholder,
  className 
}: AutoSaveTextareaProps) {
  const queryClient = useQueryClient();
  const { data: responses } = useListResponses(undefined, { 
    query: { queryKey: getListResponsesQueryKey() } 
  });
  
  const saveMutation = useSaveResponse();
  const updateMutation = useUpdateResponse();
  
  const existingResponse = responses?.find(
    r => r.exerciseNumber === exerciseNumber && r.fieldKey === fieldKey
  );
  
  const [value, setValue] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  const initialLoadDone = useRef(false);
  
  useEffect(() => {
    if (existingResponse && !initialLoadDone.current) {
      setValue(existingResponse.content);
      initialLoadDone.current = true;
    }
  }, [existingResponse]);
  
  const handleBlur = () => {
    if (!value.trim() && !existingResponse) return;
    if (existingResponse && existingResponse.content === value) return;
    
    setIsSaving(true);
    setSaveSuccess(false);
    
    const onSuccess = () => {
      setIsSaving(false);
      setSaveSuccess(true);
      queryClient.invalidateQueries({ queryKey: getListResponsesQueryKey() });
      queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
      setTimeout(() => setSaveSuccess(false), 2000);
    };
    
    if (existingResponse) {
      updateMutation.mutate(
        { id: existingResponse.id, data: { content: value } },
        { onSuccess }
      );
    } else {
      saveMutation.mutate(
        { data: { exerciseNumber, fieldKey, content: value } },
        { onSuccess }
      );
    }
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between">
        <Label htmlFor={fieldKey} className="text-base font-semibold">
          {label}
        </Label>
        <div className="flex items-center h-5">
          {isSaving && <span className="text-xs text-muted-foreground animate-pulse">Saving...</span>}
          {saveSuccess && (
            <span className="text-xs text-primary flex items-center gap-1 animate-in fade-in">
              <Check className="w-3 h-3" /> Saved
            </span>
          )}
        </div>
      </div>
      <Textarea
        id={fieldKey}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
        placeholder={placeholder}
        className="min-h-[120px] resize-y bg-background font-mono text-sm leading-relaxed"
      />
    </div>
  );
}
