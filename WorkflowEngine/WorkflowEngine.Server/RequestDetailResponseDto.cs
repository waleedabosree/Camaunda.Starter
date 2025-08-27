namespace WorkflowEngine.Server
{
    public class RequestDetailResponseDto
    {
       public string? RequestId { get; set; }
        public string? RequesterName { get; set; }
       public string? CreationDate { get; set; }
       public string? ExpiryDate { get; set; }
       public string? Status { get; set; }
        public List<AttachmentDto>? attachments { get; set; }
    }
    public class AttachmentDto
    {
        public string? FileName { get; set; }
        public string? FileType { get; set; }
        public long FileSize { get; set; }
        public string? DownloadUrl { get; set; }
    }
}
