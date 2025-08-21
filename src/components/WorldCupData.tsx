import { useState, useEffect } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertCircle, CheckCircle, Clock, RefreshCw, Globe, Code, Info } from 'lucide-react';
import { WikipediaExtractor, WorldCupMatch } from '../services/wikipediaExtractor';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';

interface WorldCupDataProps {
  shouldExtract?: boolean;
  onExtractionComplete?: (success: boolean, data?: WorldCupMatch[]) => void;
}

export function WorldCupData({ shouldExtract = false, onExtractionComplete }: WorldCupDataProps) {
  const [data, setData] = useState<WorldCupMatch[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [extractionSource, setExtractionSource] = useState<'simulation' | 'real' | 'fallback'>('simulation');
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState(false);

  const extractData = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      console.log('🔍 Starting Wikipedia data extraction...');
      console.log('📊 Using DOM path: [@id="mw-content-text"]/div[1]/table[4]/tbody/tr[1]/th/a');
      
      const result = await WikipediaExtractor.testExtraction();
      
      if (result.success && result.data) {
        setData(result.data);
        setExtractionSource(result.method);
        setLastUpdated(new Date());
        console.log('✅ Successfully extracted data:', result.data);
        onExtractionComplete?.(true, result.data);
      } else {
        throw new Error(result.error || 'Unknown extraction error');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('❌ Wikipedia extraction failed:', errorMessage);
      
      // Use fallback data
      const fallbackData = WikipediaExtractor.getFallbackData();
      setData(fallbackData);
      setExtractionSource('fallback');
      onExtractionComplete?.(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (shouldExtract) {
      extractData();
    }
  }, [shouldExtract]);

  const getStatusBadge = () => {
    if (isLoading) {
      return (
        <Badge variant="outline" className="gap-1">
          <Clock className="size-3 animate-spin" />
          Extracting...
        </Badge>
      );
    }
    
    if (error) {
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertCircle className="size-3" />
          Using Fallback
        </Badge>
      );
    }
    
    if (extractionSource === 'simulation') {
      return (
        <Badge variant="default" className="gap-1 bg-blue-600">
          <Code className="size-3" />
          DOM Simulation
        </Badge>
      );
    }
    
    if (extractionSource === 'real') {
      return (
        <Badge variant="default" className="gap-1 bg-green-600">
          <Globe className="size-3" />
          Live from Wikipedia
        </Badge>
      );
    }
    
    return (
      <Badge variant="secondary" className="gap-1">
        <CheckCircle className="size-3" />
        Static Data
      </Badge>
    );
  };

  const domPathInfo = WikipediaExtractor.getDOMPathInfo();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            FIFA World Cup Finals Data (First 10 Rows)
            <Badge variant="secondary">{data.length} records</Badge>
          </div>
          <div className="flex items-center gap-2">
            {getStatusBadge()}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={extractData}
              disabled={isLoading}
              className="gap-1"
            >
              <RefreshCw className={`size-3 ${isLoading ? 'animate-spin' : ''}`} />
              Extract
            </Button>
          </div>
        </CardTitle>
        
        {lastUpdated && (
          <p className="text-xs text-muted-foreground">
            Last extracted: {lastUpdated.toLocaleString()}
          </p>
        )}
        
        {error && (
          <div className="text-xs text-amber-600 bg-amber-50 p-2 rounded border-l-2 border-amber-200">
            <strong>Note:</strong> {error}
            <br />
            <em>Showing simulated extraction process with realistic data.</em>
          </div>
        )}
        
        <Collapsible open={showTechnicalDetails} onOpenChange={setShowTechnicalDetails}>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1 text-xs">
              <Info className="size-3" />
              {showTechnicalDetails ? 'Hide' : 'Show'} Technical Details
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-2">
            <div className="text-xs text-muted-foreground space-y-2 border rounded p-3 bg-gray-50">
              <div>
                <strong>XPath:</strong> {domPathInfo.xpath}
              </div>
              <div>
                <strong>CSS Selector:</strong> {domPathInfo.cssSelector}
              </div>
              <div>
                <strong>Source URL:</strong> https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_finals
              </div>
              <div>
                <strong>Extraction Method:</strong> {extractionSource === 'simulation' ? 'Simulated DOM parsing (demo mode)' : extractionSource === 'real' ? 'Live Wikipedia extraction' : 'Static fallback data'}
              </div>
              
              <div>
                <strong>Extraction Steps:</strong>
                <ol className="list-decimal list-inside ml-2 space-y-1 mt-1">
                  {domPathInfo.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
              
              
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Year</TableHead>
              <TableHead>Winner</TableHead>
              <TableHead>Score</TableHead>
              <TableHead>Runner-up</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((match, index) => (
              <TableRow key={`${match.year}-${index}`}>
                <TableCell>{match.year}</TableCell>
                <TableCell className="font-medium">{match.winner}</TableCell>
                <TableCell>{match.score}</TableCell>
                <TableCell>{match.runnerUp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}