import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { CheckCircle, Clock, Send } from 'lucide-react';
import { WorldCupMatch } from '../services/wikipediaExtractor';

interface ApiRequestPanelProps {
  onSendRequest: () => void;
  isLoading: boolean;
  isCompleted: boolean;
  extractedData?: WorldCupMatch[];
}

export function ApiRequestPanel({ onSendRequest, isLoading, isCompleted, extractedData = [] }: ApiRequestPanelProps) {
  const [selectedTab, setSelectedTab] = useState('request');
  const [requestBody, setRequestBody] = useState<any>({});

  // Update request body when extracted data changes
  useEffect(() => {
    if (extractedData.length > 0) {
      const values = extractedData.map(match => [
        match.year,
        match.winner,
        match.score,
        match.runnerUp
      ]);

      setRequestBody({
        values: values
      });
    }
  }, [extractedData]);

  const requestConfig = {
    method: 'POST',
    url: 'https://sheets.googleapis.com/v4/spreadsheets/{spreadsheetId}/values/{range}:append',
    headers: {
      'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
      'Content-Type': 'application/json'
    },
    queryParams: {
      valueInputOption: 'USER_ENTERED'
    },
    body: requestBody
  };

  const mockResponse = {
    spreadsheetId: "1mJ3R...xyz123",
    tableRange: "Sheet1!A1:D11",
    updates: {
      spreadsheetId: "1mJ3R...xyz123",
      updatedRange: `Sheet1!A2:D${extractedData.length + 1}`,
      updatedRows: extractedData.length,
      updatedColumns: 4,
      updatedCells: extractedData.length * 4
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Google Sheets API Request</span>
          <div className="flex items-center gap-2">
            {isCompleted && <CheckCircle className="size-4 text-green-600" />}
            {isLoading && <Clock className="size-4 text-blue-600 animate-spin" />}
            <Button 
              onClick={onSendRequest} 
              disabled={isLoading || isCompleted || extractedData.length === 0}
              size="sm"
              className="gap-2"
            >
              <Send className="size-4" />
              {isLoading ? 'Sending...' : isCompleted ? 'Sent' : 'Send Request'}
            </Button>
          </div>
        </CardTitle>
        
        {extractedData.length === 0 && (
          <p className="text-xs text-amber-600 bg-amber-50 p-2 rounded border-l-2 border-amber-200">
            ⚠️ No extracted data available. Complete the data extraction step first.
          </p>
        )}
        
        <div className="text-xs text-muted-foreground">
          <p><strong>Data Source:</strong> Wikipedia DOM extraction</p>
          <p><strong>Records to send:</strong> {extractedData.length} matches</p>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="request">Request</TabsTrigger>
            <TabsTrigger value="response" disabled={!isCompleted}>
              Response {isCompleted && <Badge variant="secondary" className="ml-2">200 OK</Badge>}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="request">
            <div className="space-y-4">
              <div>
                <h4 className="mb-2">Request Configuration</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <Badge variant="outline">{requestConfig.method}</Badge>
                    <span className="text-muted-foreground break-all">{requestConfig.url}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h5 className="mb-2">Headers</h5>
                <ScrollArea className="h-20 border rounded p-2">
                  <pre className="text-xs">
                    {JSON.stringify(requestConfig.headers, null, 2)}
                  </pre>
                </ScrollArea>
              </div>
              
              <div>
                <h5 className="mb-2">Request Body (Extracted Data)</h5>
                <ScrollArea className="h-32 border rounded p-2">
                  <pre className="text-xs">
                    {JSON.stringify(requestConfig.body, null, 2)}
                  </pre>
                </ScrollArea>
              </div>
              
              {extractedData.length > 0 && (
                <div className="text-xs text-green-700 bg-green-50 p-2 rounded">
                  ✅ Using {extractedData.length} records extracted from Wikipedia via DOM paths
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="response">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="default" className="bg-green-600">200 OK</Badge>
                <span className="text-sm text-muted-foreground">Data appended successfully</span>
              </div>
              
              <div>
                <h5 className="mb-2">Response Body</h5>
                <ScrollArea className="h-32 border rounded p-2">
                  <pre className="text-xs">
                    {JSON.stringify(mockResponse, null, 2)}
                  </pre>
                </ScrollArea>
              </div>
              
              <div className="text-sm text-muted-foreground">
                <p>✅ {mockResponse.updates.updatedRows} rows appended to Google Sheets</p>
                <p>✅ {mockResponse.updates.updatedCells} total cells updated</p>
                <p>📊 Data source: Wikipedia DOM extraction</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}