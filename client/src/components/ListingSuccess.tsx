import { useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle, ExternalLink, BarChart3, Share2, Facebook, MessageCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

interface ListingSuccessProps {
  carId: string;
  carTitle: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ListingSuccess({ carId, carTitle, isOpen, onClose }: ListingSuccessProps) {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const listingUrl = `${window.location.origin}/car/${carId}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(listingUrl);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Listing URL copied to clipboard"
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "Failed to copy",
        description: "Please copy the URL manually",
        variant: "destructive"
      });
    }
  };

  const handleShareFacebook = () => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(listingUrl)}`;
    window.open(facebookUrl, '_blank', 'width=600,height=400');
  };

  const handleShareWhatsApp = () => {
    const message = `Check out this car listing: ${carTitle} - ${listingUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGoToListing = () => {
    navigate(`/car/${carId}`);
    onClose();
  };

  const handleGoToDashboard = () => {
    navigate('/dashboard');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center text-green-600">
            <CheckCircle className="mr-2 h-6 w-6" />
            Your listing is live!
          </DialogTitle>
          <DialogDescription>
            Your car listing "{carTitle}" has been successfully created and is now visible to potential buyers.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={handleGoToListing}
              className="w-full"
              variant="outline"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Go to Listing
            </Button>
            <Button 
              onClick={handleGoToDashboard}
              className="w-full bg-orange-primary hover:bg-orange-600"
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Go to Dashboard
            </Button>
          </div>

          {/* Share Section */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center">
                <Share2 className="mr-2 h-4 w-4" />
                Share your listing
              </CardTitle>
              <CardDescription className="text-xs">
                Spread the word to find buyers faster
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* URL Copy */}
              <div className="flex space-x-2">
                <Input 
                  value={listingUrl}
                  readOnly
                  className="text-xs"
                />
                <Button 
                  size="sm" 
                  onClick={handleCopyLink}
                  variant={copied ? "default" : "outline"}
                >
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>

              {/* Social Media Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  onClick={handleShareFacebook}
                  variant="outline" 
                  size="sm"
                  className="w-full"
                >
                  <Facebook className="mr-2 h-4 w-4 text-blue-600" />
                  Facebook
                </Button>
                <Button 
                  onClick={handleShareWhatsApp}
                  variant="outline" 
                  size="sm"
                  className="w-full"
                >
                  <MessageCircle className="mr-2 h-4 w-4 text-green-600" />
                  WhatsApp
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}