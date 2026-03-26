package com.apiguardian.util;

import com.apiguardian.model.Api;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

@Component
public class CodeScannerUtil {

    private static final String REGEX_GET = "@GetMapping\\(\"(.*?)\"\\)";
    private static final String REGEX_POST = "@PostMapping\\(\"(.*?)\"\\)";

    public List<Api> scanDirectory(String directoryPath) {
        List<Api> apis = new ArrayList<>();
        try (Stream<Path> paths = Files.walk(Paths.get(directoryPath))) {
            paths.filter(Files::isRegularFile)
                    .filter(p -> p.toString().endsWith(".java"))
                    .forEach(p -> apis.addAll(scanFile(p)));
        } catch (IOException e) {
            e.printStackTrace();
        }
        return apis;
    }

    private List<Api> scanFile(Path path) {
        List<Api> apis = new ArrayList<>();
        try {
            String content = Files.readString(path);
            apis.addAll(extractApis(content, REGEX_GET, "GET"));
            apis.addAll(extractApis(content, REGEX_POST, "POST"));
        } catch (IOException e) {
            e.printStackTrace();
        }
        return apis;
    }

    private List<Api> extractApis(String content, String regex, String method) {
        List<Api> apis = new ArrayList<>();
        Pattern pattern = Pattern.compile(regex);
        Matcher matcher = pattern.matcher(content);
        while (matcher.find()) {
            String endpoint = matcher.group(1);
            apis.add(Api.builder()
                    .endpoint(endpoint)
                    .method(method)
                    .status("Active")
                    .build());
        }
        return apis;
    }
}
