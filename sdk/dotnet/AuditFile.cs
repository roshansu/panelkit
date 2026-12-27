using System.IO;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
namespace PanelKit;
/// <summary>Reuse one instance per local file. Logs metadata after committed mutations.</summary>
public sealed class AuditFile {
    private readonly string path;
    private readonly SemaphoreSlim gate=new(1,1);
    public AuditFile(string path){this.path=Path.GetFullPath(path);}
    public async Task Write(object entry){
        var data=Encoding.UTF8.GetBytes(JsonSerializer.Serialize(entry)+"\n");
        await gate.WaitAsync();
        try{
            Directory.CreateDirectory(Path.GetDirectoryName(path));
            using var stream=new FileStream(path,FileMode.Append,FileAccess.Write,FileShare.Read);
            await stream.WriteAsync(data);
            stream.Flush(true);
        }finally{gate.Release();}
    }
}
