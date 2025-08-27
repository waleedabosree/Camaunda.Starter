using Microsoft.AspNetCore.Mvc;

namespace WorkflowEngine.Server.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RequestController : ControllerBase
    {
        private readonly ILogger<RequestController> _logger;

        public RequestController(ILogger<RequestController> logger)
        {
            _logger = logger;
        }

        [HttpGet()]
        public IActionResult Get()
        {
           return Ok(new
           {
               RequestId = "12345",
               RequesterName = "John Doe",
               CreationDate = DateTime.UtcNow.AddDays(-1).ToString("o"),
               ExpiryDate = DateTime.UtcNow.AddDays(29).ToString("o"),
               Status = "Pending",
               Attachments=new List<AttachmentDto> { new AttachmentDto { FileName="File 1",FileType="png",FileSize=1024}
               ,new AttachmentDto { FileName="File 2",FileType="pdf",FileSize=3024}}
           });
        }
    }
}
