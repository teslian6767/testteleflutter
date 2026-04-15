import { useState } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Send, Check, X, Coins, MessageCircle, Phone, Paperclip, FileText, Image, File, Upload } from "lucide-react";
import { Button } from "../components/ui/button";
import { businesses } from "../data/mockData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

export default function Chat() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  const [showAttachmentDialog, setShowAttachmentDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [shareToInfo, setShareToInfo] = useState(false);
  const [attachmentType, setAttachmentType] = useState<string>("");

  // Mock data - determine if this is a received request or regular conversation
  const isReceivedRequest = id === "req-1" || id === "req-2"; // Mock logic
  const hasActiveConversation = id === "msg-2"; // Mock logic

  // Mock business - in a real app, you'd fetch this based on the message/request ID
  const business = businesses[0];

  // Mock messages
  const messages = [
    {
      id: 1,
      from: "them",
      text: "Hi, I'm interested in ordering 100 units of your wireless mouse. Can you provide a quote?",
      time: "10:30 AM"
    },
    {
      id: 2,
      from: "me",
      text: "Hello! Thank you for your interest. For 100 units, we can offer $25 per unit. Shipping is free for orders over 50 units.",
      time: "10:35 AM"
    },
    {
      id: 3,
      from: "them",
      text: "That sounds great! What's the delivery timeline?",
      time: "10:40 AM"
    },
    {
      id: 4,
      from: "me",
      text: "We can ship within 3-5 business days. Would you like to proceed with the order?",
      time: "10:42 AM"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <Link to="/conversations">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3 flex-1">
              <img
                src={business.image}
                alt={business.name}
                className="w-10 h-10 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h2 className="font-semibold">{business.name}</h2>
                <p className="text-xs text-gray-600">{business.category}</p>
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Phone className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Conversation Status Banner */}
      {hasActiveConversation && (
        <div className="bg-green-50 border-b border-green-200 p-3">
          <p className="text-sm text-green-700 text-center">
            Active conversation • Expires in 18h 24m
          </p>
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] rounded-lg p-3 ${
                msg.from === "me"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-900"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p
                className={`text-xs mt-1 ${
                  msg.from === "me" ? "text-blue-100" : "text-gray-500"
                }`}
              >
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons Area */}
      <div className="bg-white border-t border-gray-200 p-4">
        {isReceivedRequest ? (
          // Show Accept and Start Conversation buttons for received requests
          <div className="space-y-2">
            <p className="text-sm text-gray-600 mb-3 text-center">
              Accept this conversation request to continue
            </p>
            <div className="flex gap-2">
              <Button className="flex-1">
                <Check className="w-4 h-4 mr-2" />
                Accept Request
              </Button>
              <Button variant="outline" className="flex-1">
                <Coins className="w-4 h-4 mr-2" />
                Start Conversation
              </Button>
            </div>
            <Button variant="ghost" className="w-full">
              <X className="w-4 h-4 mr-2" />
              Decline
            </Button>
          </div>
        ) : hasActiveConversation ? (
          // Show message input for active conversations
          <div className="space-y-2">
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAttachmentDialog(true)}
              >
                <Paperclip className="w-5 h-5" />
              </Button>
              <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyPress={(e) => {
                  if (e.key === "Enter" && message.trim()) {
                    // Handle send message
                    setMessage("");
                  }
                }}
              />
              <Button
                onClick={() => {
                  if (message.trim()) {
                    // Handle send message
                    setMessage("");
                  }
                }}
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        ) : (
          // Show Request Conversation and Start Conversation buttons
          <div className="space-y-2">
            <Button className="w-full">
              <MessageCircle className="w-4 h-4 mr-2" />
              Request Conversation
            </Button>
            <Button variant="outline" className="w-full">
              <Coins className="w-4 h-4 mr-2" />
              Start Conversation
            </Button>
          </div>
        )}
      </div>

      {/* Attachment Dialog */}
      <Dialog open={showAttachmentDialog} onOpenChange={setShowAttachmentDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Attach File</DialogTitle>
            <DialogDescription>
              Add a file to your message. You can attach images, documents, or any other file type.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {/* File Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
              <input
                type="file"
                id="file-upload"
                onChange={(e) => {
                  const file = e.target.files ? e.target.files[0] : null;
                  setSelectedFile(file);
                  if (file) {
                    // Auto-detect file type
                    if (file.type.startsWith('image/')) {
                      setAttachmentType('image');
                    } else if (file.type.includes('pdf') || file.type.includes('document') || file.type.includes('word')) {
                      setAttachmentType('document');
                    } else {
                      setAttachmentType('other');
                    }
                  }
                }}
                className="hidden"
              />
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center"
              >
                <Upload className="w-12 h-12 text-gray-400 mb-3" />
                <p className="text-sm font-medium text-gray-700 mb-1">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-gray-500">
                  Images, documents, or any file type
                </p>
              </label>
            </div>

            {/* Selected File Display */}
            {selectedFile && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center gap-3">
                {attachmentType === 'image' ? (
                  <Image className="w-5 h-5 text-blue-600" />
                ) : attachmentType === 'document' ? (
                  <FileText className="w-5 h-5 text-blue-600" />
                ) : (
                  <File className="w-5 h-5 text-blue-600" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-blue-900 truncate">
                    {selectedFile.name}
                  </p>
                  <p className="text-xs text-blue-600">
                    {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSelectedFile(null);
                    setAttachmentType('');
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* Attachment Type Selector */}
            {selectedFile && (
              <div className="space-y-2">
                <Label htmlFor="attachment-type">Attachment Type</Label>
                <select
                  id="attachment-type"
                  value={attachmentType}
                  onChange={(e) => setAttachmentType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select type</option>
                  <option value="image">Image</option>
                  <option value="document">Document</option>
                  <option value="other">Other</option>
                </select>
              </div>
            )}

            {/* Share to Shared Information Toggle */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Label htmlFor="share-toggle" className="text-sm font-medium cursor-pointer">
                    Share to Shared Information
                  </Label>
                  <p className="text-xs text-gray-500 mt-1">
                    Make this attachment available in the shared information section
                  </p>
                </div>
                <Switch
                  id="share-toggle"
                  checked={shareToInfo}
                  onCheckedChange={setShareToInfo}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowAttachmentDialog(false);
                setSelectedFile(null);
                setAttachmentType('');
                setShareToInfo(false);
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={!selectedFile || !attachmentType}
              onClick={() => {
                // Handle file attachment
                console.log('Attaching file:', selectedFile, 'Type:', attachmentType, 'Share to Info:', shareToInfo);
                setShowAttachmentDialog(false);
                setSelectedFile(null);
                setAttachmentType('');
                setShareToInfo(false);
              }}
            >
              <Paperclip className="w-4 h-4 mr-2" />
              Attach File
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}