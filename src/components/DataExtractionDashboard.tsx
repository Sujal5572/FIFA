import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { FlowchartStep } from './FlowchartStep';
import { WorldCupData } from './WorldCupData';
import { ApiRequestPanel } from './ApiRequestPanel';
import { Play, RotateCcw, AlertTriangle } from 'lucide-react';
import { WorldCupMatch } from '../services/wikipediaExtractor';
import { Alert, AlertDescription } from './ui/alert';

const flowchartSteps = [
  {
    id: 0,
    title: "Start",
    shape: "oval" as const,
    description: "Begin the FIFA World Cup data extraction process",
    output: "Process initialized",
    status: "pending" as const
  },
  {
    id: 1,
    title: "Open Wikipedia Page",
    shape: "rectangle" as const,
    description: "Fetch Wikipedia page (simulated due to CORS restrictions)",
    input: "URL → https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals",
    output: "Wikipedia HTML content loaded",
    status: "pending" as const
  },
  {
    id: 2,
    title: "Locate Table Using DOM Path",
    shape: "rectangle" as const,
    description: "Find table using CSS selectors equivalent to [@id=\"mw-content-text\"]/div[1]/table[4]",
    input: "Parsed HTML document",
    output: "Table element identified",
    status: "pending" as const
  },
  {
    id: 3,
    title: "Extract First 10 Rows",
    shape: "rectangle" as const,
    description: "Extract first 10 data rows using tbody/tr selectors",
    input: "Table element",
    output: "10 rows of raw table data",
    status: "pending" as const
  },
  {
    id: 4,
    title: "Parse Table Columns",
    shape: "rectangle" as const,
    description: "Extract and clean Year, Winner, Score, Runner-up columns",
    input: "Raw table rows",
    output: "Structured WorldCupMatch objects",
    status: "pending" as const
  },
  {
    id: 5,
    title: "Format Data for API",
    shape: "rectangle" as const,
    description: "Convert extracted objects into Google Sheets API format",
    input: "WorldCupMatch array",
    output: "JSON values array for POST request",
    status: "pending" as const
  },
  {
    id: 6,
    title: "Configure POST Request",
    shape: "rectangle" as const,
    description: "Set up API request with extracted data and authentication",
    input: "Formatted JSON data",
    output: "Complete API request configuration",
    status: "pending" as const
  },
  {
    id: 7,
    title: "Send POST Request",
    shape: "rectangle" as const,
    description: "Execute API call to append extracted data to Google Sheets",
    input: "Configured POST request",
    output: "API response",
    status: "pending" as const
  },
  {
    id: 8,
    title: "Verify API Response",
    shape: "diamond" as const,
    description: "Validate successful data insertion (200 OK)",
    input: "API response",
    output: "Success confirmation or error handling",
    status: "pending" as const
  },
  {
    id: 9,
    title: "End",
    shape: "oval" as const,
    description: "Wikipedia extraction and Google Sheets append completed",
    input: "Successful API response",
    output: "Process complete with extracted data",
    status: "pending" as const
  }
];

export function DataExtractionDashboard() {
  const [steps, setSteps] = useState(flowchartSteps);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [showData, setShowData] = useState(false);
  const [showApiPanel, setShowApiPanel] = useState(false);
  const [apiRequestSent, setApiRequestSent] = useState(false);
  const [extractedData, setExtractedData] = useState<WorldCupMatch[]>([]);
  const [extractionTriggered, setExtractionTriggered] = useState(false);

  const resetProcess = () => {
    setSteps(flowchartSteps.map(step => ({ ...step, status: "pending" })));
    setCurrentStep(-1);
    setIsRunning(false);
    setShowData(false);
    setShowApiPanel(false);
    setApiRequestSent(false);
    setExtractedData([]);
    setExtractionTriggered(false);
  };

  const runProcess = async () => {
    setIsRunning(true);
    
    for (let i = 0; i < steps.length; i++) {
      // Update current step to active
      setSteps(prev => prev.map((step, index) => ({
        ...step,
        status: index === i ? "active" : index < i ? "completed" : "pending"
      })));
      setCurrentStep(i);
      
      // Show data extraction component when we reach the extraction steps
      if (i === 1) {
        setShowData(true);
      }

      // Trigger actual Wikipedia extraction simulation when we reach step 2
      if (i === 2) {
        setExtractionTriggered(true);
      }
      
      // Show API panel when we reach the API configuration step
      if (i === 6) {
        setShowApiPanel(true);
      }
      
      // Simulate processing time (longer for extraction steps to show the process)
      const delay = (i >= 1 && i <= 4) ? 2500 : 1500; // Longer for extraction steps
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    
    // Complete the process
    setSteps(prev => prev.map(step => ({ ...step, status: "completed" })));
    setIsRunning(false);
  };

  const handleExtractionComplete = (success: boolean, data?: WorldCupMatch[]) => {
    if (success && data) {
      setExtractedData(data);
      console.log('✅ Data extraction completed successfully:', data.length, 'records');
    } else {
      console.log('⚠️ Data extraction failed, using fallback data');
    }
  };

  const handleApiRequest = async () => {
    setApiRequestSent(true);
    console.log('📤 Sending extracted data to Google Sheets API:', extractedData.length, 'records');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('✅ API request completed');
  };

  const progress = currentStep >= 0 ? ((currentStep + 1) / steps.length) * 100 : 0;

  return (
    <div className="container mx-auto p-6 max-w-6xl space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle>FIFA World Cup Data Extraction Flowchart</CardTitle>
          <div className="flex items-center gap-4">
            <Button 
              onClick={runProcess} 
              disabled={isRunning}
              className="gap-2"
            >
              <Play className="size-4" />
              {isRunning ? 'Running Process...' : 'Start Process'}
            </Button>
            <Button 
              variant="outline" 
              onClick={resetProcess}
              className="gap-2"
            >
              <RotateCcw className="size-4" />
              Reset
            </Button>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm">Progress:</span>
                <Progress value={progress} className="flex-1" />
                <span className="text-sm">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
          
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-sm">
              <strong>Demo Mode:</strong> This demonstration simulates the Wikipedia extraction process due to browser CORS restrictions. 
              In a production environment, this would require a backend service to fetch and parse Wikipedia content using the actual DOM paths.
            </AlertDescription>
          </Alert>
          
          <div className="text-sm text-muted-foreground space-y-1">
            {/* <p>🔍 <strong>DOM Extraction Simulation:</strong> Demonstrates how to extract data using DOM paths</p>
            <p>📊 <strong>Target XPath:</strong> [@id="mw-content-text"]/div[1]/table[4]/tbody/tr[1]/th/a</p>
            <p>🌐 <strong>Source:</strong> https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals</p>
            <p>⚙️ <strong>Method:</strong> CSS selectors equivalent to XPath expressions</p> */}
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Flowchart Steps */}
        <div className="space-y-4">
          <h2>Process Steps</h2>
          <div className="space-y-3">
            {steps.map((step) => (
              <FlowchartStep key={step.id} step={step} />
            ))}
          </div>
        </div>

        {/* Right Panel - Data and API */}
        <div className="space-y-6">
          {/* Extracted Data */}
          {showData && (
            <WorldCupData 
              shouldExtract={extractionTriggered}
              onExtractionComplete={handleExtractionComplete}
            />
          )}
          
          {/* API Request Panel */}
          {showApiPanel && (
            <ApiRequestPanel 
              onSendRequest={handleApiRequest}
              isLoading={currentStep === 7 && isRunning}
              isCompleted={apiRequestSent}
              extractedData={extractedData}
            />
          )}
          
          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Instructions & Technical Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div>
                <p className="mb-2">1. Click "Start Process" to begin the extraction simulation</p>
                <p className="mb-2">2. Watch as each step demonstrates the DOM parsing process</p>
                <p className="mb-2">3. The extracted FIFA World Cup data will appear with technical details</p>
                <p className="mb-2">4. The API request will use the actual extracted data structure</p>
                <p className="mb-4">5. Use "Extract" button to re-run the extraction at any time</p>
              </div>
              
              <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-200">
                <p className="text-blue-800 mb-2"><strong>Real Implementation Details:</strong></p>
                <ul className="list-disc list-inside text-blue-700 space-y-1">
                  <li>Fetch Wikipedia HTML using CORS proxy or backend service</li>
                  <li>Parse HTML using DOMParser API</li>
                  <li>Use CSS selectors: <code>#mw-content-text table.wikitable</code></li>
                  <li>Extract table rows with <code>tbody tr</code> selectors</li>
                  <li>Clean text data (remove citations, normalize whitespace)</li>
                  <li>Validate data structure and handle edge cases</li>
                  <li>Format for Google Sheets API consumption</li>
                </ul>
              </div>
              
              <div className="mt-3 p-3 bg-green-50 rounded border-l-4 border-green-200">
                <p className="text-green-800"><strong>Production Considerations:</strong></p>
                <ul className="list-disc list-inside text-green-700 space-y-1 mt-1">
                  <li>Backend service to bypass CORS restrictions</li>
                  <li>Error handling for network failures</li>
                  <li>Rate limiting for Wikipedia requests</li>
                  <li>Data validation and sanitization</li>
                  <li>Caching to reduce API calls</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}