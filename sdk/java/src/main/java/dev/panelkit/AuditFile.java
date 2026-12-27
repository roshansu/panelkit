package dev.panelkit;
import java.nio.file.*;
import java.nio.channels.FileChannel;
import java.nio.ByteBuffer;
import java.util.Map;
import java.util.function.Consumer;
import com.fasterxml.jackson.databind.ObjectMapper;
/** One sink instance per local file. Records metadata after a committed mutation. */
public final class AuditFile implements Consumer<Map<String,Object>> {
    private final Path path;
    private final ObjectMapper mapper=new ObjectMapper();
    public AuditFile(Path path){this.path=path.toAbsolutePath();}
    @Override public synchronized void accept(Map<String,Object> event){
        try{
            Files.createDirectories(path.getParent());
            byte[] bytes=(mapper.writeValueAsString(event)+"\n").getBytes(java.nio.charset.StandardCharsets.UTF_8);
            try(var out=FileChannel.open(path,StandardOpenOption.CREATE,StandardOpenOption.WRITE,StandardOpenOption.APPEND)){
                var buffer=ByteBuffer.wrap(bytes);while(buffer.hasRemaining())out.write(buffer);out.force(true);
            }
        }catch(java.io.IOException error){throw new java.io.UncheckedIOException(error);}
    }
}
