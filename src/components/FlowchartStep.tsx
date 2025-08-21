import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

interface FlowchartStepProps {
  step: {
    id: number;
    title: string;
    shape: 'rectangle' | 'diamond' | 'oval';
    description: string;
    input?: string;
    output?: string;
    status: 'pending' | 'active' | 'completed' | 'error';
  };
}

export function FlowchartStep({ step }: FlowchartStepProps) {
  const getShapeClass = () => {
    switch (step.shape) {
      case 'oval':
        return 'rounded-full';
      case 'diamond':
        return 'rotate-45 aspect-square';
      case 'rectangle':
      default:
        return 'rounded-lg';
    }
  };

  const getStatusIcon = () => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="size-4 text-green-600" />;
      case 'active':
        return <Clock className="size-4 text-blue-600" />;
      case 'error':
        return <AlertCircle className="size-4 text-red-600" />;
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (step.status) {
      case 'completed':
        return 'bg-green-50 border-green-200';
      case 'active':
        return 'bg-blue-50 border-blue-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <Card className={`p-4 relative ${getStatusColor()}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 flex items-center justify-center gap-2">
          <Badge variant="outline" className="size-8 rounded-full p-0 flex items-center justify-center">
            {step.id}
          </Badge>
          {getStatusIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className={`${getShapeClass()} ${step.shape === 'diamond' ? 'mb-4' : ''}`}>
            <h3 className={`${step.shape === 'diamond' ? '-rotate-45 p-2' : ''}`}>
              {step.title}
            </h3>
          </div>
          
          <p className="text-sm text-muted-foreground mb-3">
            {step.description}
          </p>
          
          {step.input && (
            <div className="mb-2">
              <span className="text-xs font-medium text-blue-600">Input: </span>
              <span className="text-xs text-gray-600">{step.input}</span>
            </div>
          )}
          
          {step.output && (
            <div>
              <span className="text-xs font-medium text-green-600">Output: </span>
              <span className="text-xs text-gray-600">{step.output}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}